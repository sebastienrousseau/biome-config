// SPDX-FileCopyrightText: 2026 Sebastien Rousseau <sebastienrousseau@users.noreply.github.com>
// SPDX-License-Identifier: Apache-2.0 OR MIT

"use strict";

/**
 * Conformance suite for @sebastienrousseau/biome-config.
 *
 * The whole suite lives in @sebastienrousseau/config-kit so that all packages in
 * the family are held to one standard that cannot drift between repositories.
 * It checks packaging, declared types against runtime shapes, dependency
 * resolvability, tarball contents, licensing, version coherence, documentation
 * links, and hands the configuration to its real tool where one exists.
 *
 * Add repository-specific cases below the call, not instead of it.
 */

require("@sebastienrousseau/config-kit").runSuite({ root: __dirname + "/.." });

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { it } = require("node:test");

it("Biome loads the exported settings and applies their rules", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "biome-export-"));
  try {
    const config = JSON.stringify(require("../index.cjs"), null, 2);
    fs.writeFileSync(path.join(dir, "biome.json"), config + "\n");
    fs.writeFileSync(path.join(dir, "a.js"), "let a = 1;\nexport { a };\n");
    const biome = require.resolve("@biomejs/biome/bin/biome");
    const run = spawnSync(process.execPath, [biome, "check", "a.js"], {
      cwd: dir,
      encoding: "utf8",
    });
    const output = run.stdout + run.stderr;
    assert.doesNotMatch(output, /unknown key/);
    assert.match(output, /lint\/style\/useConst/);
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
});
