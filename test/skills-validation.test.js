import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const EXPECTED_SKILLS = [
  "sdd-adr",
  "sdd-behavior",
  "sdd-change",
  "sdd-close",
  "sdd-explore",
  "sdd-idea-brief",
  "sdd-implementation",
  "sdd-prd",
  "sdd-reconcile",
];

const ALLOWED_FRONTMATTER_KEYS = new Set([
  "name",
  "description",
  "license",
  "allowed-tools",
  "metadata",
  "compatibility",
]);

test("packaged skills match expected set, frontmatter contract, links, and SourceSpec independence", () => {
  const skillsDir = path.join(REPO_ROOT, "skills");
  const actual = fs.readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  assert.deepEqual(actual, EXPECTED_SKILLS);

  for (const name of actual) {
    const dir = path.join(skillsDir, name);
    const mdPath = path.join(dir, "SKILL.md");
    const content = fs.readFileSync(mdPath, "utf8");
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    assert.ok(match, `${name}/SKILL.md must begin with YAML frontmatter`);

    const fm = YAML.parse(match[1]);
    assert.equal(fm.name, name, `${name} frontmatter name must match directory`);
    assert.equal(typeof fm.description, "string", `${name} must have description`);
    assert.ok(fm.description.length > 10 && fm.description.length <= 500, `${name} description length`);

    for (const key of Object.keys(fm)) {
      assert.ok(ALLOWED_FRONTMATTER_KEYS.has(key), `${name} has unexpected frontmatter key: ${key}`);
    }

    for (const linkMatch of content.matchAll(/\]\(([^)]+)\)/g)) {
      const href = linkMatch[1];
      if (/^https?:\/\//.test(href) || href.startsWith("#")) continue;
      const target = path.resolve(dir, href);
      assert.ok(fs.existsSync(target), `Broken relative link in ${name}/SKILL.md: ${href}`);
    }

    assert.doesNotMatch(content, /sspc-|Pillar\s+[1-4]/i, `${name} must not contain stale SSPC/Pillar terms`);

    if (name !== "sdd-implementation") {
      assert.doesNotMatch(
        content,
        /sourcespec|runtime-edges/i,
        `${name} must remain strictly SourceSpec-independent`,
      );
    }
  }

  // Verify required User Story framing in sdd-behavior and .sdd/ideas.yaml wiring
  const behaviorMd = fs.readFileSync(path.join(skillsDir, "sdd-behavior/SKILL.md"), "utf8");
  assert.match(behaviorMd, /As a <actor\/role>/);
  assert.match(behaviorMd, /I want <observable capability>/);
  assert.match(behaviorMd, /So that <user outcome or value>/);

  for (const mappedSkill of ["sdd-idea-brief", "sdd-explore", "sdd-prd", "sdd-change"]) {
    const md = fs.readFileSync(path.join(skillsDir, mappedSkill, "SKILL.md"), "utf8");
    assert.match(md, /\.sdd\/ideas\.yaml/, `${mappedSkill} must reference .sdd/ideas.yaml`);
  }
});

test("core repository docs have valid internal links", () => {
  for (const relDoc of ["README.md", "AGENTS.md", "docs/story-driven-development.md", "docs/multi-repo.md"]) {
    const absDoc = path.join(REPO_ROOT, relDoc);
    const content = fs.readFileSync(absDoc, "utf8");
    const baseDir = path.dirname(absDoc);
    for (const linkMatch of content.matchAll(/\]\(([^)]+)\)/g)) {
      const href = linkMatch[1];
      if (/^https?:\/\//.test(href) || href.startsWith("#")) continue;
      assert.ok(fs.existsSync(path.resolve(baseDir, href)), `Broken link in ${relDoc}: ${href}`);
    }
  }
});
