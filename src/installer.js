import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, "..");
export const BUNDLED_SKILLS_DIR = path.join(PACKAGE_ROOT, "skills");
export const PACKAGE_JSON_PATH = path.join(PACKAGE_ROOT, "package.json");

export const DELIVERY_SKILLS = [
  "sdd-adr",
  "sdd-behavior",
  "sdd-change",
  "sdd-close",
  "sdd-implementation",
  "sdd-reconcile",
];

export const DISCOVERY_SKILLS = [
  "sdd-explore",
  "sdd-idea-brief",
  "sdd-prd",
];

export const ALL_V3_SKILLS = [...DELIVERY_SKILLS, ...DISCOVERY_SKILLS].sort();
const ALL_V3_SKILL_SET = new Set(ALL_V3_SKILLS);

export function readPackageVersion() {
  const pkg = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8"));
  return pkg.version;
}

export function isManagedBySdd(skillDir) {
  const skillMdPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillMdPath) || !fs.statSync(skillMdPath).isFile()) {
    return false;
  }
  const content = fs.readFileSync(skillMdPath, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return false;
  try {
    const fm = YAML.parse(match[1]);
    return fm?.metadata?.["managed-by"] === "sdd" || fm?.["managed-by"] === "sdd";
  } catch {
    return false;
  }
}

function collectFiles(rootDir, prefix = "") {
  const files = new Map();
  if (!fs.existsSync(rootDir)) return files;
  const entries = fs.readdirSync(rootDir, { withFileTypes: true })
    .filter((entry) => entry.name !== ".DS_Store")
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      for (const [childRel, buf] of collectFiles(abs, rel)) {
        files.set(childRel, buf);
      }
    } else if (entry.isFile()) {
      files.set(rel, fs.readFileSync(abs));
    }
  }
  return files;
}

function directoriesMatch(srcDir, destDir) {
  const srcFiles = collectFiles(srcDir);
  const destFiles = collectFiles(destDir);
  if (srcFiles.size !== destFiles.size) return false;
  for (const [rel, buf] of srcFiles) {
    const destBuf = destFiles.get(rel);
    if (!destBuf || !buf.equals(destBuf)) return false;
  }
  return true;
}

function writeSkillDir(srcDir, destDir) {
  fs.rmSync(destDir, { recursive: true, force: true });
  const srcFiles = collectFiles(srcDir);
  for (const [rel, buf] of srcFiles) {
    const destPath = path.join(destDir, rel);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, buf);
  }
}

export function detectLegacyWarnings(skillsDir) {
  const warnings = [];
  if (!fs.existsSync(skillsDir) || !fs.statSync(skillsDir).isDirectory()) {
    return warnings;
  }
  const entries = fs.readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const name of entries) {
    if (name.startsWith("sdd-") && !ALL_V3_SKILL_SET.has(name)) {
      warnings.push({
        directory: name,
        reason: `Legacy retired SDD directory "${name}" found; left untouched. Remove it manually if no longer needed.`,
      });
    } else if (name.startsWith("sspc-")) {
      warnings.push({
        directory: name,
        reason: `Legacy SSPC directory "${name}" found; left untouched. Remove it manually if no longer needed.`,
      });
    }
  }
  return warnings;
}

export function resolveSkillsDir(targetDir, skillsDirOption) {
  const base = path.resolve(targetDir || process.cwd());
  if (!skillsDirOption) {
    return path.join(base, ".agents", "skills");
  }
  return path.isAbsolute(skillsDirOption)
    ? skillsDirOption
    : path.resolve(base, skillsDirOption);
}

export function runInit({ targetDir, skillsDir: skillsDirOption, deliveryOnly = false, force = false } = {}) {
  const skillsDir = resolveSkillsDir(targetDir, skillsDirOption);
  const selected = deliveryOnly ? [...DELIVERY_SKILLS] : [...ALL_V3_SKILLS];
  const warnings = detectLegacyWarnings(skillsDir);
  const conflicts = [];

  for (const skill of selected) {
    const destDir = path.join(skillsDir, skill);
    if (fs.existsSync(destDir) && !force && !isManagedBySdd(destDir)) {
      conflicts.push({
        skill,
        path: destDir,
        reason: `Existing "${skill}" is not marked managed-by: sdd. Reconcile or re-run with --force to replace.`,
      });
    }
  }

  if (conflicts.length > 0) {
    return {
      ok: false,
      command: "init",
      skillsDir,
      installed: [],
      updated: [],
      unchanged: [],
      conflicts,
      warnings,
    };
  }

  fs.mkdirSync(skillsDir, { recursive: true });
  const installed = [];
  const updated = [];
  const unchanged = [];

  for (const skill of selected) {
    const srcDir = path.join(BUNDLED_SKILLS_DIR, skill);
    const destDir = path.join(skillsDir, skill);
    if (!fs.existsSync(destDir)) {
      writeSkillDir(srcDir, destDir);
      installed.push(skill);
    } else if (directoriesMatch(srcDir, destDir)) {
      unchanged.push(skill);
    } else {
      writeSkillDir(srcDir, destDir);
      updated.push(skill);
    }
  }

  return {
    ok: true,
    command: "init",
    skillsDir,
    installed,
    updated,
    unchanged,
    conflicts: [],
    warnings,
  };
}

export function runUpdate({ targetDir, skillsDir: skillsDirOption, force = false } = {}) {
  const skillsDir = resolveSkillsDir(targetDir, skillsDirOption);
  const warnings = detectLegacyWarnings(skillsDir);

  const present = ALL_V3_SKILLS.filter((skill) => fs.existsSync(path.join(skillsDir, skill)));
  if (present.length === 0) {
    return {
      ok: false,
      command: "update",
      skillsDir,
      error: `No V3 SDD skills are installed in ${skillsDir}. Run "sdd init" first.`,
      installed: [],
      updated: [],
      unchanged: [],
      conflicts: [],
      warnings,
    };
  }

  const conflicts = [];
  for (const skill of present) {
    const destDir = path.join(skillsDir, skill);
    if (!force && !isManagedBySdd(destDir)) {
      conflicts.push({
        skill,
        path: destDir,
        reason: `Existing "${skill}" is not marked managed-by: sdd. Reconcile or re-run with --force to replace.`,
      });
    }
  }

  if (conflicts.length > 0) {
    return {
      ok: false,
      command: "update",
      skillsDir,
      installed: [],
      updated: [],
      unchanged: [],
      conflicts,
      warnings,
    };
  }

  const updated = [];
  const unchanged = [];

  for (const skill of present) {
    const srcDir = path.join(BUNDLED_SKILLS_DIR, skill);
    const destDir = path.join(skillsDir, skill);
    if (directoriesMatch(srcDir, destDir)) {
      unchanged.push(skill);
    } else {
      writeSkillDir(srcDir, destDir);
      updated.push(skill);
    }
  }

  return {
    ok: true,
    command: "update",
    skillsDir,
    installed: [],
    updated,
    unchanged,
    conflicts: [],
    warnings,
  };
}
