import { parseArgs } from "node:util";

import { readPackageVersion, runInit, runUpdate } from "./installer.js";

const HELP = `SDD Skills CLI (V3)

Usage:
  sdd init [dir] [options]    Install packaged V3 SDD skills (all 9 by default)
  sdd update [dir] [options]  Refresh installed managed V3 SDD skills
  sdd --version               Print package version
  sdd --help                  Show this help text

Options:
  --delivery-only             (init only) Install only the 6 delivery skills
  --skills-dir <path>         Target skills directory (default: .agents/skills)
  --force                     Overwrite existing unmarked or legacy sdd-* skill directories
  --json                      Emit machine-readable JSON output
`;

function formatHuman(result) {
  const lines = [];
  if (result.error) {
    lines.push(`Error: ${result.error}`);
  }
  if (result.conflicts.length > 0) {
    lines.push("Refused to overwrite non-managed skill(s):");
    for (const conflict of result.conflicts) {
      lines.push(`  - ${conflict.skill}: ${conflict.reason}`);
    }
  }
  if (result.ok) {
    lines.push(`SDD ${result.command}: ${result.skillsDir}`);
    if (result.installed.length > 0) {
      lines.push(`  installed (${result.installed.length}): ${result.installed.join(", ")}`);
    }
    if (result.updated.length > 0) {
      lines.push(`  updated (${result.updated.length}): ${result.updated.join(", ")}`);
    }
    if (result.unchanged.length > 0) {
      lines.push(`  unchanged (${result.unchanged.length}): ${result.unchanged.join(", ")}`);
    }
  }
  if (result.warnings.length > 0) {
    lines.push("Warnings:");
    for (const warning of result.warnings) {
      lines.push(`  - ${warning.reason}`);
    }
  }
  return `${lines.join("\n")}\n`;
}

export async function runCli(argv) {
  if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h" || argv[0] === "help") {
    process.stdout.write(HELP);
    return 0;
  }
  if (argv[0] === "--version" || argv[0] === "-v") {
    process.stdout.write(`${readPackageVersion()}\n`);
    return 0;
  }

  const command = argv[0];
  if (command !== "init" && command !== "update") {
    process.stderr.write(`Unknown command "${command}". Run "sdd --help" for usage.\n`);
    return 2;
  }

  let parsed;
  try {
    parsed = parseArgs({
      args: argv.slice(1),
      allowPositionals: true,
      options: {
        "delivery-only": { type: "boolean", default: false },
        "skills-dir": { type: "string" },
        force: { type: "boolean", default: false },
        json: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
    });
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    return 2;
  }

  if (parsed.values.help) {
    process.stdout.write(HELP);
    return 0;
  }

  if (command === "update" && parsed.values["delivery-only"]) {
    process.stderr.write('Error: "--delivery-only" is only valid with "sdd init".\n');
    return 2;
  }

  if (parsed.positionals.length > 1) {
    process.stderr.write(`Error: Expected at most one target directory, received ${parsed.positionals.length}.\n`);
    return 2;
  }

  const targetDir = parsed.positionals[0] ?? process.cwd();
  const opts = {
    targetDir,
    skillsDir: parsed.values["skills-dir"],
    force: parsed.values.force,
  };

  const result = command === "init"
    ? runInit({ ...opts, deliveryOnly: parsed.values["delivery-only"] })
    : runUpdate(opts);

  if (parsed.values.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    const out = formatHuman(result);
    if (result.ok) {
      process.stdout.write(out);
    } else {
      process.stderr.write(out);
    }
  }

  return result.ok ? 0 : 1;
}
