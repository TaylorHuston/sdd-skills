import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { After, Given, Then, When } from "@cucumber/cucumber";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const BIN_PATH = path.join(REPO_ROOT, "bin/sdd.js");

const DELIVERY_SKILLS = [
  "sdd-adr",
  "sdd-behavior",
  "sdd-change",
  "sdd-close",
  "sdd-implementation",
  "sdd-reconcile",
];

const DISCOVERY_SKILLS = [
  "sdd-explore",
  "sdd-idea-brief",
  "sdd-prd",
];

const ALL_V3_SKILLS = [...DELIVERY_SKILLS, ...DISCOVERY_SKILLS].sort();

const stateByWorld = new WeakMap();

function getState(world) {
  let state = stateByWorld.get(world);
  if (!state) {
    state = { tmpDir: null, exitCode: 0, stdout: "", stderr: "" };
    stateByWorld.set(world, state);
  }
  return state;
}

After(function () {
  const state = stateByWorld.get(this);
  if (state?.tmpDir && fs.existsSync(state.tmpDir)) {
    fs.rmSync(state.tmpDir, { recursive: true, force: true });
  }
});

function createTempRepo(world) {
  const state = getState(world);
  state.tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sdd-bdd-"));
  return state.tmpDir;
}

function splitArgs(argString) {
  return argString.trim().split(/\s+/).filter(Boolean);
}

Given("an empty target repository", function () {
  createTempRepo(this);
});

Given("an empty target repository with a user file {string}", function (relPath) {
  const dir = createTempRepo(this);
  const full = path.join(dir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, "user-owned content\n", "utf8");
});

Given("a custom skill file at {string} with content {string}", function (relPath, content) {
  const { tmpDir } = getState(this);
  const full = path.join(tmpDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, `${content}\n`, "utf8");
});

Given("the managed skill {string} has outdated content", function (relPath) {
  const { tmpDir } = getState(this);
  const full = path.join(tmpDir, relPath);
  const outdated = [
    "---",
    "name: sdd-behavior",
    "description: Outdated managed skill",
    "metadata:",
    "  managed-by: sdd",
    "---",
    "",
    "# Outdated",
    "",
  ].join("\n");
  fs.writeFileSync(full, outdated, "utf8");
});

When("I run sdd {string}", function (argString) {
  const state = getState(this);
  const args = splitArgs(argString);
  try {
    state.stdout = execFileSync(process.execPath, [BIN_PATH, ...args], {
      cwd: state.tmpDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    state.stderr = "";
    state.exitCode = 0;
  } catch (err) {
    state.exitCode = typeof err.status === "number" ? err.status : 1;
    state.stdout = String(err.stdout ?? "");
    state.stderr = String(err.stderr ?? "");
  }
});

Then("the command succeeds", function () {
  const state = getState(this);
  assert.equal(
    state.exitCode,
    0,
    `Expected exit code 0, got ${state.exitCode}\nstdout:\n${state.stdout}\nstderr:\n${state.stderr}`,
  );
});

Then("the command fails", function () {
  const state = getState(this);
  assert.notEqual(
    state.exitCode,
    0,
    `Expected non-zero exit code, got 0\nstdout:\n${state.stdout}`,
  );
});

function assertSkillsInstalled(baseDir, skillsRelDir, expectedSkills) {
  const targetDir = path.join(baseDir, skillsRelDir);
  assert.ok(fs.existsSync(targetDir), `Expected directory to exist: ${skillsRelDir}`);
  for (const skill of expectedSkills) {
    const destSkillMd = path.join(targetDir, skill, "SKILL.md");
    const srcSkillMd = path.join(REPO_ROOT, "skills", skill, "SKILL.md");
    assert.ok(fs.existsSync(destSkillMd), `Expected ${skill}/SKILL.md to exist`);
    assert.equal(
      fs.readFileSync(destSkillMd, "utf8"),
      fs.readFileSync(srcSkillMd, "utf8"),
      `${skill}/SKILL.md should match packaged file`,
    );
    const srcAssets = path.join(REPO_ROOT, "skills", skill, "assets");
    if (fs.existsSync(srcAssets)) {
      for (const file of fs.readdirSync(srcAssets)) {
        const destAsset = path.join(targetDir, skill, "assets", file);
        assert.ok(fs.existsSync(destAsset), `Expected ${skill}/assets/${file} to exist`);
        assert.equal(
          fs.readFileSync(destAsset, "utf8"),
          fs.readFileSync(path.join(srcAssets, file), "utf8"),
        );
      }
    }
  }
}

Then("{string} contains all 9 V3 SDD skills with their templates", function (skillsRelDir) {
  const { tmpDir } = getState(this);
  assertSkillsInstalled(tmpDir, skillsRelDir, ALL_V3_SKILLS);
});

Then("{string} contains only the 6 delivery SDD skills", function (skillsRelDir) {
  const { tmpDir } = getState(this);
  assertSkillsInstalled(tmpDir, skillsRelDir, DELIVERY_SKILLS);
  const installed = fs.readdirSync(path.join(tmpDir, skillsRelDir)).sort();
  assert.deepEqual(installed, [...DELIVERY_SKILLS].sort());
});

Then("the user file {string} is unchanged", function (relPath) {
  const { tmpDir } = getState(this);
  assert.equal(fs.readFileSync(path.join(tmpDir, relPath), "utf8"), "user-owned content\n");
});

Then("the output reports all 9 skills unchanged", function () {
  const { stdout } = getState(this);
  assert.match(stdout, /unchanged.*9|9 unchanged/i);
});

Then("{string} does not exist", function (relPath) {
  const { tmpDir } = getState(this);
  assert.equal(fs.existsSync(path.join(tmpDir, relPath)), false);
});

Then("the output mentions {string} and {string}", function (a, b) {
  const { stdout, stderr } = getState(this);
  const combined = `${stdout}\n${stderr}`;
  assert.ok(combined.includes(a), `Expected output to mention "${a}", got:\n${combined}`);
  assert.ok(combined.includes(b), `Expected output to mention "${b}", got:\n${combined}`);
});

Then("{string} still contains {string}", function (relPath, expected) {
  const { tmpDir } = getState(this);
  const content = fs.readFileSync(path.join(tmpDir, relPath), "utf8");
  assert.ok(content.includes(expected), `Expected ${relPath} to contain "${expected}"`);
});

Then("{string} is marked managed by sdd", function (relPath) {
  const { tmpDir } = getState(this);
  const content = fs.readFileSync(path.join(tmpDir, relPath), "utf8");
  assert.match(content, /managed-by:\s*sdd/);
});

Then("the output reports {string} updated", function (skill) {
  const { stdout } = getState(this);
  assert.ok(stdout.includes(skill), `Expected output to include ${skill}:\n${stdout}`);
  assert.match(stdout, /updated/i);
});

Then("{string} matches the packaged skill", function (relPath) {
  const { tmpDir } = getState(this);
  const skillName = path.basename(path.dirname(relPath));
  const expected = fs.readFileSync(path.join(REPO_ROOT, "skills", skillName, "SKILL.md"), "utf8");
  const actual = fs.readFileSync(path.join(tmpDir, relPath), "utf8");
  assert.equal(actual, expected);
});

Then("the output suggests running {string}", function (cmd) {
  const { stdout, stderr } = getState(this);
  const combined = `${stdout}\n${stderr}`;
  assert.ok(combined.includes(cmd), `Expected output to suggest "${cmd}", got:\n${combined}`);
});

Then("the output warns about legacy directory {string}", function (dirName) {
  const { stdout, stderr } = getState(this);
  const combined = `${stdout}\n${stderr}`;
  assert.match(combined, /warn|legacy/i);
  assert.ok(combined.includes(dirName), `Expected warning to mention "${dirName}", got:\n${combined}`);
});

Then("stdout is valid JSON with {int} installed skills and {int} conflicts", function (installedCount, conflictCount) {
  const { stdout } = getState(this);
  const data = JSON.parse(stdout);
  assert.equal(data.installed.length, installedCount);
  assert.equal(data.conflicts.length, conflictCount);
});
