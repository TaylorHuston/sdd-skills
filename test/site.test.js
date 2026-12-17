import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const siteRoot = new URL("../site/", import.meta.url);

async function readSite() {
  const [html, script, styles] = await Promise.all([
    readFile(new URL("index.html", siteRoot), "utf8"),
    readFile(new URL("site.js", siteRoot), "utf8"),
    readFile(new URL("styles.css", siteRoot), "utf8"),
  ]);
  return { html, script, styles };
}

test("public guide leads with a worked change and setup, and documents all 9 skills", async () => {
  const { html } = await readSite();
  const guideSections = ["example", "implementation", "problem", "model", "process", "traceability", "resources"];
  const positions = guideSections.map((id) => html.indexOf(`id="${id}"`));

  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((left, right) => left - right));
  assert.match(html, /When I change the title to "Draft 2" and the body to "Snow"/);
  assert.match(html, /Then the editor shows title "Draft 2" and body "Snow"/);
  assert.match(html, /git diff &lt;base&gt; --\ngit status --short --untracked-files=all/);

  const expectedSkills = [
    "sdd-idea-brief",
    "sdd-explore",
    "sdd-prd",
    "sdd-reconcile",
    "sdd-change",
    "sdd-implementation",
    "sdd-behavior",
    "sdd-close",
    "sdd-adr",
  ];
  for (const skill of expectedSkills) {
    assert.ok(html.includes(skill), `Expected site/index.html to mention ${skill}`);
  }

  assert.match(html, /features\/\*\.feature/);
  assert.match(html, /\.sdd\/ideas\.yaml/);
  assert.match(html, /npx skills add TaylorHuston\/sdd-skills/);
  assert.match(html, /base\.\.candidate/);

  // Ensure retired CLI, legacy concepts, and internal spike labels are absent
  assert.doesNotMatch(html, /sdd setup|sdd init|sdd update|sdd validate|sdd doctor|sdd context|install-lock\.json/);
  assert.doesNotMatch(html, /\/sdd-apply|\/sdd-review|\/sdd-epic-update|\/sdd-epic-verify|tasks\.md|review\.md/);
  assert.doesNotMatch(html, /\bv3\b/i);
});

test("public guide has unique fragment targets, valid anchors, and matching site.js navigation targets", async () => {
  const { html, script } = await readSite();
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const fragments = [...html.matchAll(/\shref="#([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

  assert.deepEqual(duplicateIds, []);
  assert.ok(fragments.length > 0);
  assert.deepEqual(
    [...new Set(fragments.filter((fragment) => !ids.includes(fragment)))],
    [],
  );

  for (const id of ["top", "problem", "model", "process", "traceability", "example", "implementation", "toolchain", "resources"]) {
    assert.ok(ids.includes(id), `Expected section id="${id}" in site/index.html`);
    assert.ok(script.includes(`${id}:`), `Expected navigationTarget key "${id}" in site/site.js`);
  }
});

test("public guide preserves clipboard fallback feedback and reduced-motion accessibility", async () => {
  const { html, script, styles } = await readSite();

  assert.match(html, /id="copy-command"/);
  assert.match(html, /<pre><code>npx skills add TaylorHuston\/sdd-skills<\/code><\/pre>/);
  assert.match(script, /writeText\(commandText\.textContent\.trim\(\)\)/);
  assert.match(html, /aria-live="polite"/);
  assert.match(script, /navigator\.clipboard\.writeText/);
  assert.match(script, /label\.textContent = "Selected"/);
  assert.match(script, /label\.textContent = "Copy failed"/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(styles, /:focus-visible/);
});
