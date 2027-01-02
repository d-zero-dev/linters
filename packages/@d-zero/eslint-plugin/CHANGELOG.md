# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.0.0-alpha.7](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.6...v6.0.0-alpha.7) (2027-01-02)

**Note:** Version bump only for package @d-zero/eslint-plugin





# [6.0.0-alpha.6](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.5...v6.0.0-alpha.6) (2026-12-25)

**Note:** Version bump only for package @d-zero/eslint-plugin





# [6.0.0-alpha.5](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.4...v6.0.0-alpha.5) (2026-12-25)

* feat(eslint-plugin)!: require Node.js 26 and take the metadata from package.json ([111cf24](https://github.com/d-zero-dev/linters/commit/111cf24799a0aa1a979cac6e38ff324643363f93))

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.74.0 ([4285eae](https://github.com/d-zero-dev/linters/commit/4285eaec9cdef82accf2e8e091b9aa8e5cf09651))
* **deps:** update typescript-eslint monorepo to v8.75.0 ([9c77df1](https://github.com/d-zero-dev/linters/commit/9c77df1a3b6a57f65385accf0fa116ecfa7d76e9))
* **deps:** update typescript-eslint monorepo to v8.76.0 ([f1e9808](https://github.com/d-zero-dev/linters/commit/f1e98088f7e2aba8f4ab1d239717c41ccd49ecfe))

### BREAKING CHANGES

* Node.js 26 or later is required.


# [6.0.0-alpha.4](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.3...v6.0.0-alpha.4) (2026-12-03)

**Note:** Version bump only for package @d-zero/eslint-plugin





## [5.1.4](https://github.com/d-zero-dev/linters/compare/v5.1.3...v5.1.4) (2026-12-02)

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.74.0 ([4285eae](https://github.com/d-zero-dev/linters/commit/4285eaec9cdef82accf2e8e091b9aa8e5cf09651))


# [6.0.0-alpha.3](https://github.com/d-zero-dev/linters/compare/v5.1.3...v6.0.0-alpha.3) (2026-11-10)

### Bug Fixes

- **eslint-plugin:** detect Vue [@click](https://github.com/click) and v-on:click via template body visitor ([aa87919](https://github.com/d-zero-dev/linters/commit/aa87919a68909fc961ce541963ddd4f6ead76b05))

# 6.0.0-alpha.2 (2026-06-24)

# 6.0.0-alpha.1 (2026-06-24)

# 6.0.0-alpha.0 (2026-06-24)

# [6.0.0-alpha.2](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.1...v6.0.0-alpha.2) (2026-06-24)

**Note:** Version bump only for package @d-zero/eslint-plugin

# [6.0.0-alpha.1](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.0...v6.0.0-alpha.1) (2026-06-24)

## [5.1.3](https://github.com/d-zero-dev/linters/compare/v5.1.2...v5.1.3) (2026-10-27)

**Note:** Version bump only for package @d-zero/eslint-plugin

## [5.1.1](https://github.com/d-zero-dev/linters/compare/v5.1.0...v5.1.1) (2026-10-23)

**Note:** Version bump only for package @d-zero/eslint-plugin

# [5.1.0](https://github.com/d-zero-dev/linters/compare/v5.0.0...v5.1.0) (2026-04-08)

### Bug Fixes

- **eslint-plugin:** allow jQuery .click() without arguments as programmatic click execution ([afcd9fa](https://github.com/d-zero-dev/linters/commit/afcd9fae568ab51ec043e79668c4d7794ef96848))
- **eslint:** avoid false positives for non-jQuery .click() calls ([901c810](https://github.com/d-zero-dev/linters/commit/901c8105d419a8ba52e5c9204e671d8960b67d26))

### Features

- **eslint-plugin:** add new package with no-click-event rule ([692651c](https://github.com/d-zero-dev/linters/commit/692651cce7a78bf09872201a09f70ec3a84bda5e))

# Changelog

All notable changes to this project will be documented in this file.

## [5.0.0] - TBD

### Added

- Initial release of @d-zero/eslint-plugin
- Added `no-click-event` rule to discourage click event handlers in favor of Invoker Commands API
  - Detects `addEventListener('click')`
  - Detects `onclick` IDL property assignment
  - Detects jQuery `.on('click')` and `.click()`
  - Detects React `onClick` JSX attribute
  - Detects Vue `@click` and `v-on:click`
