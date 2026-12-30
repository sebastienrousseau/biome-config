<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

<p align="center">
  <img src="https://cloudcdn.pro/config/v1/logos/config.svg" alt="biome-config logo" width="128" />
</p>

<h1 align="center">@sebastienrousseau/biome-config</h1>

<p align="center">
  Shareable Biome settings for linting and formatting JavaScript and TypeScript.
</p>

<p align="center">
  <a href="https://github.com/sebastienrousseau/biome-config/actions"><img src="https://img.shields.io/github/actions/workflow/status/sebastienrousseau/biome-config/ci.yml?branch=main&style=for-the-badge&logo=github" alt="Build Status" /></a>
  <a href="https://www.npmjs.com/package/@sebastienrousseau/biome-config"><img src="https://img.shields.io/npm/v/%40sebastienrousseau%2Fbiome-config.svg?style=for-the-badge&color=fc8d62&logo=npm" alt="npm package" /></a>
  <a href="https://sebastienrousseau.com/biome-config/"><img src="https://img.shields.io/badge/docs-sebastienrousseau.com-brightgreen.svg?style=for-the-badge&logo=github" alt="Documentation" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/sebastienrousseau/biome-config"><img src="https://img.shields.io/ossf-scorecard/github.com/sebastienrousseau/biome-config?style=for-the-badge&label=OpenSSF%20Scorecard&logo=openssf" alt="OpenSSF Scorecard" /></a>
  <a href="https://www.bestpractices.dev/projects/14504"><img src="https://img.shields.io/cii/level/14504?style=for-the-badge&label=OpenSSF%20Best%20Practices&logo=openssf" alt="OpenSSF Best Practices" /></a>
  <a href="LICENSE-APACHE"><img src="https://img.shields.io/badge/license-Apache--2.0%20OR%20MIT-blue.svg?style=for-the-badge" alt="License: Apache-2.0 OR MIT" /></a>
  <a href="#stability-guarantees"><img src="https://img.shields.io/badge/node->=%2020.0.0-93450a.svg?style=for-the-badge&logo=node.js" alt="Node >= 20.0.0" /></a>
</p>

---

## Contents

### Getting started

- [Install](#install): npm, pnpm, yarn or bun
- [Requirements](#requirements): Node.js and tool versions
- [Quick Start](#quick-start): extend it in one file

### Ecosystem

- [The @sebastienrousseau/biome-config ecosystem](#the-sebastienrousseaubiome-config-ecosystem): related packages

### Library reference

- [Capabilities at a glance](#capabilities-at-a-glance): what is set
- [Ecosystem comparison](#ecosystem-comparison): not published
- [Benchmarks](#benchmarks): load time
- [Features](#features): what the package does
- [Configuration](#configuration): changing a setting
- [Examples](#examples): runnable scripts

### Operational

- [When not to use @sebastienrousseau/biome-config](#when-not-to-use-sebastienrousseaubiome-config): limitations
- [Development](#development): tests and lint
- [Security](#security): reporting and release signing
- [Documentation](#documentation): reference guides
- [Stability guarantees](#stability-guarantees): versions and the Node.js floor
- [License](#license)

---

## Install

```bash
npm install --save-dev @sebastienrousseau/biome-config @biomejs/biome
```

With another package manager, use `pnpm add -D`, `yarn add -D` or `bun add -d` and
the same names. To install every web preset in the family at once, use
[`@sebastienrousseau/config`](https://github.com/sebastienrousseau/config).

---

## Requirements

-  Node.js 20.0.0 or later. CI runs Node.js 20, 22 and 24 on Linux, macOS and
  Windows.
-  [Biome](https://biomejs.dev/) 2

---

## Quick Start

Create `biome.json`:

```json
{
  "extends": ["./node_modules/@sebastienrousseau/biome-config/biome.json"]
}
```

Then check your project:

```bash
npx biome check
```

---

## The @sebastienrousseau/biome-config ecosystem

This package is one of a family that shares one style and one version. The
[family list](https://github.com/sebastienrousseau/config/blob/main/docs/FAMILY.md)
has them all.

| Component | Purpose | Use case |
| :--- | :--- | :--- |
| [biome-config](https://github.com/sebastienrousseau/biome-config) | Biome formatter and linter settings | This package |
| [config](https://github.com/sebastienrousseau/config) | Every web preset in one install | Adopting several tools at once |
| [config-kit](https://github.com/sebastienrousseau/config-kit) | The tests every package in the family runs | Maintaining the family |

---

## Capabilities at a glance

| Area | What is set |
| :--- | :--- |
| Linting | Biome's recommended rules, plus errors for unused variables, `let` that could be `const`, and redundant boolean casts |
| Formatting | 2 spaces, LF line endings, 80 columns |
| Imports | Sorted when Biome's assist runs |
| Formats | `biome.json`, and the settings as a CommonJS or ES module export with type declarations |

---

## Ecosystem comparison

Not published. This package has not been measured against other shared
configurations, so this README makes no comparison.

---

## Benchmarks

| Scenario | Result | Environment |
| :--- | ---: | :--- |
| Loading the settings, average of 500 loads | 0.06 ms | macOS, Apple silicon, 2026-12-29 |

`npm run bench` repeats it. How long the tool takes on your code depends on the
tool and the code.

---

## Features

- **One file to extend.** `biome.json` holds every setting.
- **No runtime dependencies.** The package is settings only.
- **Checked with Biome itself.** The test suite hands `biome.json` to the real tool.

---

## Configuration

Settings in your own `biome.json` override the ones it extends:

```json
{
  "extends": ["./node_modules/@sebastienrousseau/biome-config/biome.json"],
  "formatter": { "lineWidth": 100 }
}
```

---

## Examples

`npm run examples` runs the scripts in [`examples/`](examples/README.md): the
CommonJS and ES module imports, and overrides.

---

## When not to use @sebastienrousseau/biome-config

- **You rely on ESLint plugins** that have no Biome equivalent. Use [eslint-config](https://github.com/sebastienrousseau/eslint-config).
-  **You use Biome 1.** These settings are for Biome 2, which Biome 1 rejects.

---

## Development

```bash
git clone https://github.com/sebastienrousseau/biome-config.git
cd biome-config
npm ci
make                  # tests, then lint
```

[`DEVELOPMENT.md`](DEVELOPMENT.md) covers the toolchain and what CI checks.

---

## Security

Report vulnerabilities privately, as [`SECURITY.md`](SECURITY.md) describes.
Dependabot, CodeQL and OpenSSF Scorecard run on the repository. Commits on `main`
are signed, and the release key is in [`KEYS.asc`](KEYS.asc):

```text
4B7F16C909C7A8EE9BED338A4F047EDF5F90F638
```

---

## Documentation

- [API](docs/API.md), [features](docs/FEATURES.md) and [migration](docs/MIGRATION.md)
- [Architecture](docs/ARCHITECTURE.md) and [decisions](docs/adr/README.md)
- [Changelog](CHANGELOG.md)
- [Governance](GOVERNANCE.md) and [support](SUPPORT.md)

---

## Stability guarantees

-  **Versions** move in `0.0.1` steps, together with the rest of the family.
-  **Rules:** below 0.1.0 any release may change what is reported in your code. The
  changelog names each change.
-  **Node.js 20.0.0** is the minimum. It rises only when an older version reaches the
  end of its support, and the changelog says so.

---

## License

Dual-licensed under [Apache-2.0](LICENSE-APACHE) or [MIT](LICENSE-MIT), at your
option.
