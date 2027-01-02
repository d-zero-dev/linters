# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.0.0-alpha.7](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.6...v6.0.0-alpha.7) (2027-01-02)

**Note:** Version bump only for package @d-zero/markuplint-config





# [6.0.0-alpha.6](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.5...v6.0.0-alpha.6) (2026-12-25)

**Note:** Version bump only for package @d-zero/markuplint-config





# [6.0.0-alpha.5](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.4...v6.0.0-alpha.5) (2026-12-25)

* feat(markuplint)!: update Markuplint to 5.11.0 and require Node.js 26 ([950995e](https://github.com/d-zero-dev/linters/commit/950995ea58e54887cd00c0a21fa40d16fd6ea912))

### BREAKING CHANGES

* Node.js 26 or later is required, and `heading-levels-match-aria` is enabled.


# [6.0.0-alpha.4](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.3...v6.0.0-alpha.4) (2026-12-03)

### Bug Fixes

* **deps:** update dependency markuplint to v5.6.1 ([f3952ab](https://github.com/d-zero-dev/linters/commit/f3952ab7d06e8cb26ae090445edfd5de0a0e80fa))
* **deps:** update dependency markuplint to v5.7.0 ([0e6bee2](https://github.com/d-zero-dev/linters/commit/0e6bee20961f25901ae8038fd2c19841bf4bb8dc))


## [5.1.4](https://github.com/d-zero-dev/linters/compare/v5.1.3...v5.1.4) (2026-12-02)

**Note:** Version bump only for package @d-zero/markuplint-config





# [6.0.0-alpha.3](https://github.com/d-zero-dev/linters/compare/v5.1.3...v6.0.0-alpha.3) (2026-11-10)

- feat(markuplint)!: upgrade to Markuplint v5 and add a JSX config ([1937221](https://github.com/d-zero-dev/linters/commit/1937221a6c5c987d77208baf3ab33371c48e2e7e))

### BREAKING CHANGES

- the package requires Node.js 24 or later. The default
  config no longer parses .pug files; extend
  @d-zero/markuplint-config/pug and install @markuplint/pug-parser,
  otherwise .pug files are skipped. The parsers and @markuplint/react-spec
  are optional peer dependencies that projects install themselves.
  markuplint:compat is enabled. Markuplint v5 reports new violations
  (URL values, ARIA parent roles, dialog autofocus and others),
  lowers some severities such as require-h1 to warning, and D-ZERO rules
  now appear as d-zero/* in the output.

# 6.0.0-alpha.2 (2026-06-24)

# 6.0.0-alpha.1 (2026-06-24)

# 6.0.0-alpha.0 (2026-06-24)

### Features

- **markuplint-config:** add l- and p- prefixes to class naming rule ([659e20d](https://github.com/d-zero-dev/linters/commit/659e20db7fc8b3e95ac3c8c5996fb44533524cf1))

# [6.0.0-alpha.2](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.1...v6.0.0-alpha.2) (2026-06-24)

**Note:** Version bump only for package @d-zero/markuplint-config

# [6.0.0-alpha.1](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.0...v6.0.0-alpha.1) (2026-06-24)

## [5.1.3](https://github.com/d-zero-dev/linters/compare/v5.1.2...v5.1.3) (2026-10-27)

### Bug Fixes

- **markuplint:** update markuplint to 4.18.5 ([10f0c54](https://github.com/d-zero-dev/linters/commit/10f0c54a7a33869dda0b39e6b1b3897dffb1a845)), closes [markuplint/markuplint#4405](https://github.com/markuplint/markuplint/issues/4405)

## [5.1.1](https://github.com/d-zero-dev/linters/compare/v5.1.0...v5.1.1) (2026-10-23)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.1.0](https://github.com/d-zero-dev/linters/compare/v5.0.0...v5.1.0) (2026-04-08)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.23 ([05cf701](https://github.com/d-zero-dev/linters/commit/05cf701c578232742b0e7b4f6fdc62243b365b88))
- **markuplint:** simplify popovertarget rule and add popovertargetaction rule ([ffab813](https://github.com/d-zero-dev/linters/commit/ffab813fefafc4f6352cbfdb0976861f580b4dd0))

### Features

- **markuplint:** require command attribute on button elements ([bf12f7d](https://github.com/d-zero-dev/linters/commit/bf12f7d4ab0bffef3e07a230dd8c63adb70e60aa))

# [5.0.0](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.76...v5.0.0) (2026-01-05)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.76](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.75...v5.0.0-alpha.76) (2025-12-18)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.75](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.74...v5.0.0-alpha.75) (2025-12-11)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.74](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.73...v5.0.0-alpha.74) (2025-11-25)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.22 ([03df4cf](https://github.com/d-zero-dev/linters/commit/03df4cf81d7756ee9e4b342308e85e937ae0c791))
- **deps:** update dependency markuplint to v4.14.0 ([01e40dc](https://github.com/d-zero-dev/linters/commit/01e40dcfbcc816e31950884177169d9dbfd61521))

# [5.0.0-alpha.73](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.72...v5.0.0-alpha.73) (2025-10-17)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.72](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.71...v5.0.0-alpha.72) (2025-10-17)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.71](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.70...v5.0.0-alpha.71) (2025-08-25)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.21 ([39349e1](https://github.com/d-zero-dev/linters/commit/39349e18253a10edb26934a514b411c8b046b9ac))
- **deps:** update dependency markuplint to v4.13.1 ([21c8c02](https://github.com/d-zero-dev/linters/commit/21c8c02874da896a53b255b16c4d77837903f4a2))

# [5.0.0-alpha.70](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.69...v5.0.0-alpha.70) (2025-08-13)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.20 ([1f27fd2](https://github.com/d-zero-dev/linters/commit/1f27fd28b3600f26b0e63bf28a9cf7e57e8323e0))

# [5.0.0-alpha.69](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.68...v5.0.0-alpha.69) (2025-07-16)

### Bug Fixes

- **markuplint:** add exclusions for image src naming rules ([ae266d7](https://github.com/d-zero-dev/linters/commit/ae266d796e82b6ad459bd4954cadfb2c23c8708a))

# [5.0.0-alpha.68](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.67...v5.0.0-alpha.68) (2025-07-11)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.67](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.66...v5.0.0-alpha.67) (2025-06-26)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.66](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.65...v5.0.0-alpha.66) (2025-06-26)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.65](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.64...v5.0.0-alpha.65) (2025-06-16)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.64](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.63...v5.0.0-alpha.64) (2025-06-16)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.63](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.62...v5.0.0-alpha.63) (2025-04-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.19 ([48fba42](https://github.com/d-zero-dev/linters/commit/48fba426cebc7d3905788b8ad5ec245f27100072))

# [5.0.0-alpha.62](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.61...v5.0.0-alpha.62) (2025-03-14)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.61](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.60...v5.0.0-alpha.61) (2025-03-12)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.18 ([7ca74a6](https://github.com/d-zero-dev/linters/commit/7ca74a66f8d2e6af1891e6fb383772aea9f93f12))
- **deps:** update dependency markuplint to v4.11.8 ([3d9430c](https://github.com/d-zero-dev/linters/commit/3d9430c88c5c2be2e11ae0ac9044a55f8c135dbf))

# [5.0.0-alpha.60](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.59...v5.0.0-alpha.60) (2025-03-03)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.17 ([a0814ea](https://github.com/d-zero-dev/linters/commit/a0814ea01e9c86b046030ca1c222f167cd5b06d3))
- **deps:** update dependency markuplint to v4.11.7 ([33887ec](https://github.com/d-zero-dev/linters/commit/33887ec58a446bfcab64707dbc887f51b89e40be))

# [5.0.0-alpha.59](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.58...v5.0.0-alpha.59) (2025-02-21)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.58](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.57...v5.0.0-alpha.58) (2025-02-12)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.16 ([64942b4](https://github.com/d-zero-dev/linters/commit/64942b438f411cb9791a27b6db60b32030514cbf))
- **deps:** update dependency markuplint to v4.11.6 ([7be77f6](https://github.com/d-zero-dev/linters/commit/7be77f647b31cf72be1c2727f707c5ac17a7b078))

# [5.0.0-alpha.57](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.56...v5.0.0-alpha.57) (2025-02-10)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.56](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.55...v5.0.0-alpha.56) (2025-02-05)

### Bug Fixes

- **deps:** update dependency markuplint to v4.11.5 ([711b6d0](https://github.com/d-zero-dev/linters/commit/711b6d0329d30fb27981af833b62a63a4c4f7aa1))

# [5.0.0-alpha.55](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.54...v5.0.0-alpha.55) (2025-01-06)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.54](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.53...v5.0.0-alpha.54) (2024-12-16)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.53](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.52...v5.0.0-alpha.53) (2024-12-09)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.52](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.51...v5.0.0-alpha.52) (2024-12-05)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.51](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.50...v5.0.0-alpha.51) (2024-12-04)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.13 ([92ef873](https://github.com/d-zero-dev/linters/commit/92ef87339b1cb3ec6ba18e6bbc1a3da6e3ee077f))
- **deps:** update dependency @markuplint/pug-parser to v4.6.14 ([7bb1b76](https://github.com/d-zero-dev/linters/commit/7bb1b76ccc6be1a5e13a3b194fc214d5bee33cc2))
- **deps:** update dependency markuplint to v4.11.3 ([81d2a04](https://github.com/d-zero-dev/linters/commit/81d2a047fbc9ccf4803d47fc895ef4ffb083cd9d))
- **deps:** update dependency markuplint to v4.11.4 ([8019ac7](https://github.com/d-zero-dev/linters/commit/8019ac74f89802224e00c2f94241729f5f849842))

### Features

- **markuplint:** add `extendsConfig` function ([e10df26](https://github.com/d-zero-dev/linters/commit/e10df266ffdb87e1d0424a7db8be72e29bf7ebac))
- **markuplint:** add `nameWith` function ([20cdbd3](https://github.com/d-zero-dev/linters/commit/20cdbd3bc958b273d310956e5f195a45f7dcd4ae))

# [5.0.0-alpha.50](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.49...v5.0.0-alpha.50) (2024-10-31)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.49](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.48...v5.0.0-alpha.49) (2024-10-31)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.12 ([01d86b9](https://github.com/d-zero-dev/linters/commit/01d86b937edf6df87a3dc01703c0acd7d3cc6384))
- **deps:** update dependency markuplint to v4.11.2 ([ac22019](https://github.com/d-zero-dev/linters/commit/ac2201915c4cb0eb50f25efd6e131191ddab89fc))

# [5.0.0-alpha.48](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.47...v5.0.0-alpha.48) (2024-10-29)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.11 ([6f2efc3](https://github.com/d-zero-dev/linters/commit/6f2efc3ffe703238ac94839b9ceffcad83b259fa))
- **deps:** update dependency markuplint to v4.11.1 ([9e90439](https://github.com/d-zero-dev/linters/commit/9e904399ed319151e933b4f23ed0ef405e640f0f))

### Features

- **markuplint:** a要素href省略原則禁止を追加 ([406f026](https://github.com/d-zero-dev/linters/commit/406f02686a3fb33e9ebc0184ea40569e9a96aaf0))
- **markuplint:** a要素javascriptスキームの原則禁止を追加 ([398d395](https://github.com/d-zero-dev/linters/commit/398d395895a0f990d72204089dbc05c5308b1123))
- **markuplint:** br要素原則禁止を追加 ([3771bbc](https://github.com/d-zero-dev/linters/commit/3771bbce0c5e40a5a9e434f4ef35b409218e6da6))
- **markuplint:** img要素alt省略原則禁止を追加 ([d3c2ab0](https://github.com/d-zero-dev/linters/commit/d3c2ab0b77f69ca4ccae9491ed7518e30beacb1a))

# [5.0.0-alpha.47](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.46...v5.0.0-alpha.47) (2024-10-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.10 ([f66ee10](https://github.com/d-zero-dev/linters/commit/f66ee103e002f6c0cad89aae83ef25c96d998b25))
- **deps:** update dependency markuplint to v4.11.0 ([ded93d0](https://github.com/d-zero-dev/linters/commit/ded93d0bd08e628981fd75c222d905751ac77840))

# [5.0.0-alpha.46](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.45...v5.0.0-alpha.46) (2024-10-15)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.9 ([21ee66a](https://github.com/d-zero-dev/linters/commit/21ee66a97e97b2bde526dbf0be02acbccd477875))
- **deps:** update dependency markuplint to v4.10.0 ([106bc82](https://github.com/d-zero-dev/linters/commit/106bc8215c4c59d257328af90aa6a8117ac4e6c8))
- **deps:** update dependency markuplint to v4.10.1 ([6d886b0](https://github.com/d-zero-dev/linters/commit/6d886b06f4ed9fe34d09d3b6e67cbc64b47b0fe3))
- **markuplint:** disable `required-attr` to `script[src^='https://']` ([7c87d32](https://github.com/d-zero-dev/linters/commit/7c87d32f1f5a6b89565f79cb08f51ed03998ba0a))

### Features

- **markuplint:** html accepts the prefix attribute ([1fd7118](https://github.com/d-zero-dev/linters/commit/1fd7118680a960a8d81224c911d334cd64478566))

# [5.0.0-alpha.45](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.44...v5.0.0-alpha.45) (2024-10-09)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.44](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.43...v5.0.0-alpha.44) (2024-10-08)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.43](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.42...v5.0.0-alpha.43) (2024-09-30)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.7 ([f7c2062](https://github.com/d-zero-dev/linters/commit/f7c20622df17dae14569f2f814cb40fbe5fb1d17))

# [5.0.0-alpha.42](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.41...v5.0.0-alpha.42) (2024-09-02)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.6 ([347678a](https://github.com/d-zero-dev/linters/commit/347678a9393d6df10114c8ca6236d1e8ede5d42a))

# [5.0.0-alpha.41](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.40...v5.0.0-alpha.41) (2024-07-31)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.40](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.39...v5.0.0-alpha.40) (2024-07-17)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.39](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.38...v5.0.0-alpha.39) (2024-07-05)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.38](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.37...v5.0.0-alpha.38) (2024-07-05)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.37](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.36...v5.0.0-alpha.37) (2024-06-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.5 ([a68d86f](https://github.com/d-zero-dev/linters/commit/a68d86f54c32a0d04eb31fd3f3d92aa191ff364b))
- **deps:** update dependency markuplint to v4.9.2 ([e3f3f62](https://github.com/d-zero-dev/linters/commit/e3f3f625f326bbf7520e345dbfdcb2471f5b1f71))

# [5.0.0-alpha.36](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.35...v5.0.0-alpha.36) (2024-06-24)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.35](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.34...v5.0.0-alpha.35) (2024-06-11)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.34](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.33...v5.0.0-alpha.34) (2024-06-10)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.4 ([eadece1](https://github.com/d-zero-dev/linters/commit/eadece125a4df79c9767b0816d05d58caa38b20f))
- **deps:** update dependency markuplint to v4.9.1 ([a614f52](https://github.com/d-zero-dev/linters/commit/a614f52a9ada80e5d91022bb0deca6ecb498e006))

# [5.0.0-alpha.33](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.32...v5.0.0-alpha.33) (2024-05-29)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.3 ([c819ce9](https://github.com/d-zero-dev/linters/commit/c819ce9fb60ec0c1d32f7e619c170bdecb971a1f))
- **deps:** update dependency markuplint to v4.9.0 ([675a9a8](https://github.com/d-zero-dev/linters/commit/675a9a85948c942664f5ea88285960bcc061c37b))

# [5.0.0-alpha.32](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.31...v5.0.0-alpha.32) (2024-05-24)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.31](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.30...v5.0.0-alpha.31) (2024-05-23)

### Features

- **markuplint:** replace `recommended` with `recommended-static-html` ([6207ec8](https://github.com/d-zero-dev/linters/commit/6207ec83c2df1fe013b63aa58b57bd9690440870))

# [5.0.0-alpha.30](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.29...v5.0.0-alpha.30) (2024-05-21)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.29](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.28...v5.0.0-alpha.29) (2024-05-21)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.28](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.27...v5.0.0-alpha.28) (2024-05-21)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.27](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.26...v5.0.0-alpha.27) (2024-05-17)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.26](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.25...v5.0.0-alpha.26) (2024-05-14)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.25](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.24...v5.0.0-alpha.25) (2024-05-13)

**Note:** Version bump only for package @d-zero/markuplint-config

# [5.0.0-alpha.24](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.23...v5.0.0-alpha.24) (2024-05-08)

**Note:** Version bump only for package @d-zero/markuplint-config
