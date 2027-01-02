# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.0.0-alpha.7](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.6...v6.0.0-alpha.7) (2027-01-02)

### Bug Fixes

* **deps:** update dependency commitizen to v6.1.1 ([4a9b185](https://github.com/d-zero-dev/linters/commit/4a9b185db0c3832c98efd897240e831b9bb90de8))
* **deps:** update dependency eslint-plugin-import-x to v4.20.5 ([118ca4d](https://github.com/d-zero-dev/linters/commit/118ca4df4124bd25b0b370b925f99a252ae8f984))
* **deps:** update dependency eslint-plugin-jsdoc to v65.10.0 ([442ef06](https://github.com/d-zero-dev/linters/commit/442ef067b453fdb5f430c1d4af4f2dfadab46225))
* **deps:** update dependency eslint-plugin-jsdoc to v65.10.1 ([76cd788](https://github.com/d-zero-dev/linters/commit/76cd78863f41c393648a3fa223da15c1a738a0b9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.10.3 ([673d833](https://github.com/d-zero-dev/linters/commit/673d8336eafb4bfdfc06427b2d7897635ecc5f26))
* **deps:** update dependency eslint-plugin-jsdoc to v65.10.4 ([a5f833f](https://github.com/d-zero-dev/linters/commit/a5f833f3de821d0df344a108d201e0cdd8c8c211))
* **deps:** update dependency eslint-plugin-jsdoc to v65.11.0 ([d47fe43](https://github.com/d-zero-dev/linters/commit/d47fe432198baac4bc6d82963ddca3b90ede52dd))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.2 ([2c8084d](https://github.com/d-zero-dev/linters/commit/2c8084daf8878d061b17cd7ab64fa0f7c9d2d1f3))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.3 ([b193485](https://github.com/d-zero-dev/linters/commit/b193485a1adc5844fb9f1d96386ef45ae87dc708))
* **deps:** update dependency textlint to v16.2.1 ([a203594](https://github.com/d-zero-dev/linters/commit/a203594a95ae550cd6f475639d4af3f19192d6c9))
* **deps:** update dependency textlint to v16.2.2 ([c739039](https://github.com/d-zero-dev/linters/commit/c739039557bf9421554130c7d2b54930f1c7e603))
* **deps:** update dependency textlint to v16.2.3 ([10d06a5](https://github.com/d-zero-dev/linters/commit/10d06a5f81ff6f47eaef51c357d3079c5ce57ab7))
* **deps:** update dependency textlint to v16.2.4 ([28d5df7](https://github.com/d-zero-dev/linters/commit/28d5df7201454545a5e6aac8f85faa695571c272))
* **deps:** update dependency textlint to v16.2.5 ([e374fab](https://github.com/d-zero-dev/linters/commit/e374fab23d163136f8eb49208c6ff96f09d2a9a5))
* **deps:** update dependency textlint-plugin-html to v1.0.2 ([73ba518](https://github.com/d-zero-dev/linters/commit/73ba5181b50e6e1ad9363bd0938c866dd2fb37e9))
* **deps:** update oxlint monorepo to v1.100.0 ([4450a76](https://github.com/d-zero-dev/linters/commit/4450a76ec8952f2176e8a6bd9073feece93a5411))


# [6.0.0-alpha.6](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.5...v6.0.0-alpha.6) (2026-12-25)

* fix(lint-staged)!: pass when every staged file is ignored ([7e0809b](https://github.com/d-zero-dev/linters/commit/7e0809b5cf74205a971b3bd54c57982825e1624a))

### Bug Fixes

* **deps:** update dependency textlint-rule-preset-jtf-style to v3.1.1 ([b20f6ae](https://github.com/d-zero-dev/linters/commit/b20f6ae82acfeb65fe306150cfa41a495fafda2b))

### BREAKING CHANGES

* oxlint must be 1.60.0 or later, the first version that has the option.


# [6.0.0-alpha.5](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.4...v6.0.0-alpha.5) (2026-12-25)

* feat(commitlint)!: load the cz-customizable config from the project ([b32b9c9](https://github.com/d-zero-dev/linters/commit/b32b9c9c388f50c0feb552549471b5ee74feb3e0))
* feat(eslint)!: move to ESLint 10 and adopt the recommended rules of unicorn 81 ([ae11130](https://github.com/d-zero-dev/linters/commit/ae1113021f19f2e575dc8da75c3394f103a203c2))
* feat(stylelint)!: require Node.js 26 ([0bf90a0](https://github.com/d-zero-dev/linters/commit/0bf90a0b1eaa9d706dc98937da41ec1e9a292145))
* feat(stylelint-rules)!: require Node.js 26 ([638ee1c](https://github.com/d-zero-dev/linters/commit/638ee1cf8f5c0b14823aa4e12c56439a588d6e39))
* feat(textlint)!: require Node.js 26 ([d37f87c](https://github.com/d-zero-dev/linters/commit/d37f87c2cc176a37c6cacec526feac37d6902525))
* feat(pug-lint)!: require Node.js 26 ([96639ce](https://github.com/d-zero-dev/linters/commit/96639cebad096ae469b61337c4661b53d064489c))
* feat(prettier)!: require Node.js 26 ([a07cccb](https://github.com/d-zero-dev/linters/commit/a07cccb95af5a8210e010f3ed5e18a34fe1ec7be))
* feat(markuplint)!: update Markuplint to 5.11.0 and require Node.js 26 ([950995e](https://github.com/d-zero-dev/linters/commit/950995ea58e54887cd00c0a21fa40d16fd6ea912))
* feat(lint-staged)!: require Node.js 26 ([3a29afe](https://github.com/d-zero-dev/linters/commit/3a29afeb7e21a17e9f39522e9036143613c3d7d0))
* feat(cspell)!: require Node.js 26 ([1f1f721](https://github.com/d-zero-dev/linters/commit/1f1f721aa8d28d923bdb0cfbe996acf1a484dab3))
* feat(cz)!: require Node.js 26 ([e571e40](https://github.com/d-zero-dev/linters/commit/e571e403808235a53503c4ad1ca4bc31a06d8857))
* feat(oxlint-plugin)!: require Node.js 26 ([849e35f](https://github.com/d-zero-dev/linters/commit/849e35f03b007a5842c8a5a1f5da1a44c77dee2c))
* feat(oxlint)!: require Node.js 26 ([2482044](https://github.com/d-zero-dev/linters/commit/248204489ad4530ca247d89bef201b001345432d))
* feat(eslint-plugin)!: require Node.js 26 and take the metadata from package.json ([111cf24](https://github.com/d-zero-dev/linters/commit/111cf24799a0aa1a979cac6e38ff324643363f93))
* feat(repo)!: remove @d-zero/csstree-scss-syntax ([d7a2e8f](https://github.com/d-zero-dev/linters/commit/d7a2e8f70cb1b8d09c71895321777e64301761e5)), closes [#1351](https://github.com/d-zero-dev/linters/issues/1351)
* feat(stylelint)!: move to Stylelint 18 and remove the Sass config ([0707e06](https://github.com/d-zero-dev/linters/commit/0707e065e72bb3181c62fb22f2158c00b37e5583))
* feat(stylelint-rules)!: require Stylelint 18 and drop Sass support ([5472a19](https://github.com/d-zero-dev/linters/commit/5472a195ec48285bc62d22acaea46217cd8bca6f))
* feat(lint-staged)!: drop .scss and keep quoted file names intact ([dee62a9](https://github.com/d-zero-dev/linters/commit/dee62a9d7b864bf260b2066174a73257f3a80e27))
* feat(cspell)!: stop applying the CSS word list to .scss files ([1846d91](https://github.com/d-zero-dev/linters/commit/1846d914479d0d71dc62ebac3c32bb61831ec9c4))

### Bug Fixes

* **deps:** update commitlint monorepo to v21.3.0 ([1a2894a](https://github.com/d-zero-dev/linters/commit/1a2894a84da21822e6500429a8efcc05c259e720))
* **deps:** update dependency commitizen to v5 ([2206b5a](https://github.com/d-zero-dev/linters/commit/2206b5a111cded35fdec7840285a12edaf49aa8e))
* **deps:** update dependency commitizen to v5 ([288d304](https://github.com/d-zero-dev/linters/commit/288d304f7e500791c43cf7250c2c1aa3a33fd2ab))
* **deps:** update dependency commitizen to v5.1.0 ([62f9aa6](https://github.com/d-zero-dev/linters/commit/62f9aa683690e925da8667dc9c7a72015a24a681))
* **deps:** update dependency commitizen to v5.1.0 ([42e3681](https://github.com/d-zero-dev/linters/commit/42e36812434c03c66536c339a2424150fd4a9877))
* **deps:** update dependency commitizen to v6 ([3ca591b](https://github.com/d-zero-dev/linters/commit/3ca591b1e28ae54991ca152d2555daf0df13beda))
* **deps:** update dependency commitizen to v6 ([3619b80](https://github.com/d-zero-dev/linters/commit/3619b8020cddb6068eb34df3391306d2ed30ba89))
* **deps:** update dependency cspell to v10.6.0 ([62d7e1a](https://github.com/d-zero-dev/linters/commit/62d7e1af7a0bdbd07a3436d763d995420f5a26cf))
* **deps:** update dependency cspell to v10.7.0 ([9448fc9](https://github.com/d-zero-dev/linters/commit/9448fc95144ab04dcdd706434a07cd0d45badb64))
* **deps:** update dependency cspell to v10.7.0 ([246d2a2](https://github.com/d-zero-dev/linters/commit/246d2a2f708a332c14de79cef477b9c73b34a6a1))
* **deps:** update dependency eslint-plugin-import-x to v4.19.0 ([799826e](https://github.com/d-zero-dev/linters/commit/799826e1df7b9ed5c41a1e81bdd61d9c6fc7aa16))
* **deps:** update dependency eslint-plugin-import-x to v4.19.0 ([a363e61](https://github.com/d-zero-dev/linters/commit/a363e611a151b903f1b2c785e8fe78b63a7d88b2))
* **deps:** update dependency eslint-plugin-import-x to v4.19.1 ([0c056d5](https://github.com/d-zero-dev/linters/commit/0c056d5cc04e443fb1a83ef21723c6d53223f5c5))
* **deps:** update dependency eslint-plugin-import-x to v4.19.1 ([d260eb9](https://github.com/d-zero-dev/linters/commit/d260eb94b03ae33a89849780b815dcf7dc22c1b0))
* **deps:** update dependency eslint-plugin-import-x to v4.20.0 ([4d5acde](https://github.com/d-zero-dev/linters/commit/4d5acde5c0eab5806a443b855b427735f1fdbd75))
* **deps:** update dependency eslint-plugin-import-x to v4.20.0 ([3182b57](https://github.com/d-zero-dev/linters/commit/3182b5757ca2ffdf47b4d0b31c80a901e3419aae))
* **deps:** update dependency eslint-plugin-import-x to v4.20.1 ([2456c7d](https://github.com/d-zero-dev/linters/commit/2456c7d3bb71371d6d95289d4161ce1ec643c077))
* **deps:** update dependency eslint-plugin-import-x to v4.20.1 ([28449ba](https://github.com/d-zero-dev/linters/commit/28449ba130d5ab8a0ccaa6b0565ae031fa82718d))
* **deps:** update dependency eslint-plugin-import-x to v4.20.2 ([39b577d](https://github.com/d-zero-dev/linters/commit/39b577d642822cb3ad899e1abeebf47d215fa7f5))
* **deps:** update dependency eslint-plugin-import-x to v4.20.2 ([b92907b](https://github.com/d-zero-dev/linters/commit/b92907be75a748d1125f4b0d4055b9d23cb7e2ed))
* **deps:** update dependency eslint-plugin-import-x to v4.20.3 ([7a6736d](https://github.com/d-zero-dev/linters/commit/7a6736d37cff3917ace5390b7d7535d7e2c871e3))
* **deps:** update dependency eslint-plugin-import-x to v4.20.3 ([f004d13](https://github.com/d-zero-dev/linters/commit/f004d1388e8b8c5172a97e55876dfc196d5b9099))
* **deps:** update dependency eslint-plugin-import-x to v4.20.4 ([0aeb750](https://github.com/d-zero-dev/linters/commit/0aeb750b337e3e74e1a8cf3c71e3975d9c0a0d88))
* **deps:** update dependency eslint-plugin-import-x to v4.20.4 ([9c83b1b](https://github.com/d-zero-dev/linters/commit/9c83b1ba571de363f69bde03ae3ca39cad97e3be))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.0 ([d6663dd](https://github.com/d-zero-dev/linters/commit/d6663dda5b6d31dfd35a78056195a8b2f6b93216))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.1 ([b4c64a2](https://github.com/d-zero-dev/linters/commit/b4c64a25a6816ecdb73f0e522f1d675ee2b9f721))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.2 ([82b2d73](https://github.com/d-zero-dev/linters/commit/82b2d7314986edd25140048fceafc33ade0a6523))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.3 ([a9f7269](https://github.com/d-zero-dev/linters/commit/a9f7269e3a4c20acf6a44a466a23d6c38dacd0bf))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.3 ([822d01b](https://github.com/d-zero-dev/linters/commit/822d01b019a1418179530244bc2aa84fdad5bbf4))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.0 ([36a9668](https://github.com/d-zero-dev/linters/commit/36a9668f0d76615ee8612798535261a348d1a6d2))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.0 ([48159f3](https://github.com/d-zero-dev/linters/commit/48159f36f7da8de56c15e47a57ea5d6de0fb5a72))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.1 ([cba2f96](https://github.com/d-zero-dev/linters/commit/cba2f9693b595206501f6a14b645f7d5840147b9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.1 ([63260db](https://github.com/d-zero-dev/linters/commit/63260db63ecb8dc1f79a3a3d0f018ccca5a95fd9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.2 ([b1cc942](https://github.com/d-zero-dev/linters/commit/b1cc942b01eb86a8fade99934b843dec9fc502e9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.2 ([b3b21e6](https://github.com/d-zero-dev/linters/commit/b3b21e6ece43e70af653fb4122710977cf9aeee8))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.3 ([42da7b3](https://github.com/d-zero-dev/linters/commit/42da7b304ff2a601de81e6f7e1ff5aed4d4d28f6))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.3 ([56b320d](https://github.com/d-zero-dev/linters/commit/56b320dc9ec46591c52bc04114925399aa508d90))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.4 ([97e878b](https://github.com/d-zero-dev/linters/commit/97e878b05fb01bc00eda2015753f5a7467808fe6))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.4 ([d6c5d06](https://github.com/d-zero-dev/linters/commit/d6c5d0648fa884026b166c78d74c085ae5969d1b))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.5 ([d4082e5](https://github.com/d-zero-dev/linters/commit/d4082e5ae62e78a32237731c27b39def92815351))
* **deps:** update dependency eslint-plugin-jsdoc to v65.7.5 ([9ffe725](https://github.com/d-zero-dev/linters/commit/9ffe725640e7d8e184943e7fb01bc44934072c78))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.0 ([d1718a3](https://github.com/d-zero-dev/linters/commit/d1718a3f2446ee3d14ce99314bdb41a67aac6f71))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.0 ([e355da8](https://github.com/d-zero-dev/linters/commit/e355da8aafb05b6f3a1317ee1921dc1d813b109f))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.2 ([9f6ae4c](https://github.com/d-zero-dev/linters/commit/9f6ae4ce23567bd8108e796dcb430313c4d67aec))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.2 ([f3cdf18](https://github.com/d-zero-dev/linters/commit/f3cdf181ea094ebdde97d48229c280368e14b30d))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.3 ([cd92458](https://github.com/d-zero-dev/linters/commit/cd924585d77af006eecfd7c7cb41eb25c875ad15))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.3 ([517ccb4](https://github.com/d-zero-dev/linters/commit/517ccb4c4cec7977faba6be7a8f820b4ceb46ea9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.4 ([ba58bf7](https://github.com/d-zero-dev/linters/commit/ba58bf77775da66602e7595d76501e8cf7bd79dc))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.4 ([b8f90b6](https://github.com/d-zero-dev/linters/commit/b8f90b612b19e028c8b1e01895a533defeeebb1a))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.5 ([e3352ad](https://github.com/d-zero-dev/linters/commit/e3352ad40f1bbb4217de0b1f1ae3059fbbc2b154))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.5 ([e8cf84c](https://github.com/d-zero-dev/linters/commit/e8cf84ca60c50c36377871159d677ebd39b620f2))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.6 ([a1f16c6](https://github.com/d-zero-dev/linters/commit/a1f16c64158c2b36beb723ff295d2153ec0b1db9))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.6 ([b25ac5c](https://github.com/d-zero-dev/linters/commit/b25ac5cace0320e2ff587e35ac55af72fbf43844))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.7 ([59e7909](https://github.com/d-zero-dev/linters/commit/59e7909def80591a236fe401419d6ba5dae08980))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.7 ([65c3021](https://github.com/d-zero-dev/linters/commit/65c302195a76c82ec4c60fe6622b098014643029))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.8 ([2c6e51f](https://github.com/d-zero-dev/linters/commit/2c6e51f9b64a4190d45881520791007ac0dcc456))
* **deps:** update dependency eslint-plugin-jsdoc to v65.8.8 ([137df42](https://github.com/d-zero-dev/linters/commit/137df423989030de285adec4630b9c00927955c8))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.0 ([9b3f349](https://github.com/d-zero-dev/linters/commit/9b3f3498cae354efeed674093b1fb119d21258b6))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.0 ([5c30326](https://github.com/d-zero-dev/linters/commit/5c30326db3e40cdcf13fb82e458428f6fcc640e6))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.1 ([ac50a72](https://github.com/d-zero-dev/linters/commit/ac50a723ae76ca4e489c976c82066a06e98fcd76))
* **deps:** update dependency eslint-plugin-jsdoc to v65.9.1 ([f90f87a](https://github.com/d-zero-dev/linters/commit/f90f87aff8966ddf4c0341b7dc7007abb8b5fca2))
* **deps:** update dependency eslint-plugin-oxlint to v1.99.0 ([abbf810](https://github.com/d-zero-dev/linters/commit/abbf81009f40187d62fcec20f6672a228d2308cf))
* **deps:** update dependency eslint-plugin-unicorn to v80 ([1fa1e61](https://github.com/d-zero-dev/linters/commit/1fa1e614a72b129f88e76f2bcbf1e924867a4234))
* **deps:** update dependency eslint-plugin-unicorn to v81 ([7253d34](https://github.com/d-zero-dev/linters/commit/7253d34422bc4e4805ffc7e38fda7674c32c0a31))
* **deps:** update dependency eslint-plugin-unicorn to v81.0.2 ([e5585e7](https://github.com/d-zero-dev/linters/commit/e5585e7cc5f286c397352c60bdd98b6bb6c835a7))
* **deps:** update dependency globals to v17.15.0 ([5f3d1a9](https://github.com/d-zero-dev/linters/commit/5f3d1a975a0beae5031644a2aa1f914782c1e627))
* **deps:** update dependency globals to v17.15.0 ([59dd25a](https://github.com/d-zero-dev/linters/commit/59dd25a7aec1b24379fe1c66530fbf0838e2d935))
* **deps:** update dependency globals to v17.15.1 ([7ad30d6](https://github.com/d-zero-dev/linters/commit/7ad30d6c52d941dcaa1c32917c4de67d51fd97ea))
* **deps:** update dependency lint-staged to v17.6.3 ([85ada8a](https://github.com/d-zero-dev/linters/commit/85ada8ab6b86eaf7347f440421944b235edd8bc0))
* **deps:** update dependency lint-staged to v17.7.0 ([0fd41c7](https://github.com/d-zero-dev/linters/commit/0fd41c7e62d08ec514518212934ca1e612d08e7e))
* **deps:** update dependency lint-staged to v17.7.0 ([00bf831](https://github.com/d-zero-dev/linters/commit/00bf831c8d3b773cb928a4f87e4ccd302871060b))
* **deps:** update dependency lint-staged to v17.7.1 ([5564a1e](https://github.com/d-zero-dev/linters/commit/5564a1e6ff8925e61ed71afd293c9a041c70e411))
* **deps:** update dependency lint-staged to v17.7.1 ([362b20e](https://github.com/d-zero-dev/linters/commit/362b20eddaf962c6444b7d4bef83fcbb5f97739e))
* **deps:** update dependency prettier to v3.10.2 ([a996db3](https://github.com/d-zero-dev/linters/commit/a996db3b46afadc459597e87fd522477b846e63f))
* **deps:** update dependency prettier to v3.10.2 ([3a66161](https://github.com/d-zero-dev/linters/commit/3a66161db074a59de6288a42d5ed51ec6d480d32))
* **deps:** update dependency prettier to v3.10.3 ([dba6006](https://github.com/d-zero-dev/linters/commit/dba60067c889dc31246430b8650a7d2657e233cd))
* **deps:** update dependency prettier to v3.10.3 ([e44ca3a](https://github.com/d-zero-dev/linters/commit/e44ca3aef75e2f7a44d4182b47e4a3f5b2adcc28))
* **deps:** update dependency stylelint-config-recess-order to v7.10.2 ([efad559](https://github.com/d-zero-dev/linters/commit/efad559a633e0aab4c356c5c732ea3d946d3f7c8))
* **deps:** update dependency stylelint-order to v9 ([2871490](https://github.com/d-zero-dev/linters/commit/287149071c07c8afb1f31ba056efb41f80c632a3))
* **deps:** update dependency stylelint-use-logical to v3 ([1587553](https://github.com/d-zero-dev/linters/commit/158755372f72f3fcf300b7969faaa5bd89b6ddfb))
* **deps:** update dependency textlint to v16 ([6235385](https://github.com/d-zero-dev/linters/commit/62353858da276cf7bfa2d9e588d7d9915c2fc95f))
* **deps:** update dependency textlint to v16.1.4 ([67a928e](https://github.com/d-zero-dev/linters/commit/67a928e342f0cf6df4a723ce630c178c6d479794))
* **deps:** update dependency textlint to v16.2.0 ([afc42e5](https://github.com/d-zero-dev/linters/commit/afc42e53fff95223b9a29109b3105201cad85844))
* **deps:** update dependency textlint to v16.2.0 ([70cd17a](https://github.com/d-zero-dev/linters/commit/70cd17afe69cda9e471645b22ffc4c4fa742a6b8))
* **deps:** update dependency textlint-rule-preset-japanese to v10.1.0 ([1662b2f](https://github.com/d-zero-dev/linters/commit/1662b2f3cc2c729af6fc71845facbb2559cb7e77))
* **deps:** update dependency textlint-rule-preset-jtf-style to v3.1.0 ([4977a44](https://github.com/d-zero-dev/linters/commit/4977a447eee5e4bae18531b4b302ec25efe82630))
* **deps:** update typescript-eslint monorepo to v8.74.0 ([4285eae](https://github.com/d-zero-dev/linters/commit/4285eaec9cdef82accf2e8e091b9aa8e5cf09651))
* **deps:** update typescript-eslint monorepo to v8.75.0 ([9c77df1](https://github.com/d-zero-dev/linters/commit/9c77df1a3b6a57f65385accf0fa116ecfa7d76e9))
* **deps:** update typescript-eslint monorepo to v8.76.0 ([f1e9808](https://github.com/d-zero-dev/linters/commit/f1e98088f7e2aba8f4ab1d239717c41ccd49ecfe))
* **eslint:** keep unicorn/number-literal-case off ([89f82e0](https://github.com/d-zero-dev/linters/commit/89f82e0e76f60d2d6b3f9286c26f317beb2e7a56))
* **github:** fail ci-ok unless every job it needs succeeded ([601263f](https://github.com/d-zero-dev/linters/commit/601263feab042f384fb6d9a6d6dcde6dc1343fa2)), closes [d-zero-dev/kamado#633](https://github.com/d-zero-dev/kamado/issues/633)
* **github:** fail ci-ok unless every job it needs succeeded ([5f65ff7](https://github.com/d-zero-dev/linters/commit/5f65ff7ec7abc3a1035b2f161a3ed725a2f9607a)), closes [d-zero-dev/kamado#633](https://github.com/d-zero-dev/kamado/issues/633)
* **github:** make full-ci-ok read the result of every job of the run ([b9faaf3](https://github.com/d-zero-dev/linters/commit/b9faaf3e5b74d3f3d8ffb4e90b9f3b1d7aaa6b9e))
* **github:** make full-ci-ok read the result of every job of the run ([e404b8f](https://github.com/d-zero-dev/linters/commit/e404b8f82efffa835ef64390e4232ff45c5152ef))
* **github:** run the lines step of the Nightly without the Yarn 1 option ([e705a3c](https://github.com/d-zero-dev/linters/commit/e705a3c2ea268c2568365819b8694d412b57be1f))
* **lint-staged:** export defaultMapping again ([2ad89c7](https://github.com/d-zero-dev/linters/commit/2ad89c714c927d4210b21e3cf1755aff5135d7ba))
* **oxlint:** turn off unicorn/number-literal-case ([32cbae3](https://github.com/d-zero-dev/linters/commit/32cbae37ecaa30eca64b72d4c8842057aee1e9f7))
* **repo:** anchor the cspell ignore pattern to the repository root ([01656ff](https://github.com/d-zero-dev/linters/commit/01656ffac9afe75d6248cf0976b87ae786e9e320))
* **repo:** let cspell check a worktree under .claude ([63552e3](https://github.com/d-zero-dev/linters/commit/63552e3809045112b4054705070f1a7551f860a2))
* **stylelint-rules:** accept arrays and objects in the same option ([0f94d58](https://github.com/d-zero-dev/linters/commit/0f94d589caec8df9f627758036166d1804dc0abd))
* **textlint:** depend on textlint-rule-prh ([4a2874c](https://github.com/d-zero-dev/linters/commit/4a2874c978e67eefee2699a3729e00b7cc6c6124))

### BREAKING CHANGES

* `.scss` is removed from the default mapping.
* `@d-zero/stylelint-config/scss` is removed, Node.js ^22.22.2, ^24.15.0 or
  >=26.0.0 is required, and CSS is parsed with the standard parser. The rules added in
  stylelint-config-recommended 19 and `@d-zero/no-sass-syntax` are enabled.
* ESLint 10 and Node.js 26 or later are required. More than 200 rules of
  eslint-plugin-unicorn, `no-useless-assignment` and `preserve-caught-error` are enabled.
  `sort-class-members` is removed. `eslint-plugin-eslint-comments` is replaced with
  `@eslint-community/eslint-plugin-eslint-comments` 4.
* Node.js ^22.22.2, ^24.15.0 or >=26.0.0 is required. The
  `allowMultipleSelectors` option and SCSS partial name handling are removed. The component rules
  report selectors and at-rule contents they used to skip.
* Node.js 26 or later is required, and `heading-levels-match-aria` is enabled.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required, as in every package of v6.
* Node.js 26 or later is required.
* Node.js 26 or later is required. The types in a config given by a relative path
  now apply, and a config that cannot be loaded is an error.
* the package is no longer published from v6.
* the words listed for CSS files are no longer accepted in `.scss` files.


# [6.0.0-alpha.4](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.3...v6.0.0-alpha.4) (2026-12-03)

### Bug Fixes

* **deps:** update commitlint monorepo to v21.3.0 ([aafdce7](https://github.com/d-zero-dev/linters/commit/aafdce74f0e48a362fe1e1f87e1ea83d7181814a))
* **deps:** update dependency cspell to v10.6.0 ([2e8bc96](https://github.com/d-zero-dev/linters/commit/2e8bc964a37340384d9c42f43a0103be0b987c93))
* **deps:** update dependency eslint-plugin-import-x to v4.18.1 ([0f112a8](https://github.com/d-zero-dev/linters/commit/0f112a851e8d62b0f6fdd994c51398ec52edcda2))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.1 ([489b4f3](https://github.com/d-zero-dev/linters/commit/489b4f3fac964fd7303acd642f4cccdec5f31d49))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.2 ([1a4b011](https://github.com/d-zero-dev/linters/commit/1a4b0116821ac61ad2f689ad55be95928997f08a))
* **deps:** update dependency lint-staged to v17.6.3 ([f76e28a](https://github.com/d-zero-dev/linters/commit/f76e28a9e6702fd8ea6405b22347d1e83b2a4710))
* **deps:** update dependency markuplint to v5.6.1 ([f3952ab](https://github.com/d-zero-dev/linters/commit/f3952ab7d06e8cb26ae090445edfd5de0a0e80fa))
* **deps:** update dependency markuplint to v5.7.0 ([0e6bee2](https://github.com/d-zero-dev/linters/commit/0e6bee20961f25901ae8038fd2c19841bf4bb8dc))
* **deps:** update dependency postcss-selector-parser to v7.2.1 ([2ac91d8](https://github.com/d-zero-dev/linters/commit/2ac91d806e402ad2fa34bd37eb36b09aff6db74a))
* **deps:** update dependency prettier to v3.10.1 ([5551427](https://github.com/d-zero-dev/linters/commit/555142760672d84f28b0cf17544459aedee555e0))
* **deps:** update dependency stylelint-config-recess-order to v7.10.2 ([1d7dda6](https://github.com/d-zero-dev/linters/commit/1d7dda6495e487bd11827d0c1cff331ff38a0a9e))
* **deps:** update dependency stylelint-order to v8.1.3 ([93d9e75](https://github.com/d-zero-dev/linters/commit/93d9e75862fb78adbc058d277fa65aa50801a960))
* **deps:** update dependency stylelint-order to v9 ([45dd5ca](https://github.com/d-zero-dev/linters/commit/45dd5ca81a191029a8e53bdee2a9f64679400ff2))
* **deps:** update dependency stylelint-scss to v7.5.0 ([06d602f](https://github.com/d-zero-dev/linters/commit/06d602f8cc1ed787febc679e8a556b53f9aef5d7))
* **deps:** update dependency stylelint-use-logical to v3 ([0445144](https://github.com/d-zero-dev/linters/commit/0445144d1b6839a2b8447964f8a39547fba71b90))
* **deps:** update dependency textlint to v16 ([4ea4aab](https://github.com/d-zero-dev/linters/commit/4ea4aab4bf245e2b6a9962212b095efdc8f20d73))
* **deps:** update dependency textlint to v16.1.4 ([449dd71](https://github.com/d-zero-dev/linters/commit/449dd711011a87be5d8fa8e43d7b1795d50d56a2))
* **deps:** update dependency textlint-rule-preset-ja-spacing to v3.1.0 ([4dbb73f](https://github.com/d-zero-dev/linters/commit/4dbb73fa4d70729ff6043e54c06ec3af5aeae292))
* **deps:** update dependency textlint-rule-preset-japanese to v10.1.0 ([b15bc19](https://github.com/d-zero-dev/linters/commit/b15bc197163186fc12e313800c64846909e9ac1f))
* **deps:** update dependency textlint-rule-preset-jtf-style to v3.1.0 ([589d3aa](https://github.com/d-zero-dev/linters/commit/589d3aac3b1c59db05e3e258f4b034a6f55b7035))
* **deps:** update oxlint monorepo to v1.95.0 ([adcf77c](https://github.com/d-zero-dev/linters/commit/adcf77c1e3f8519cb2b20bb658d08093541716b3))


## [5.1.4](https://github.com/d-zero-dev/linters/compare/v5.1.3...v5.1.4) (2026-12-02)

### Bug Fixes

* **deps:** update commitlint monorepo to v21.3.0 ([1a2894a](https://github.com/d-zero-dev/linters/commit/1a2894a84da21822e6500429a8efcc05c259e720))
* **deps:** update dependency cspell to v10.6.0 ([62d7e1a](https://github.com/d-zero-dev/linters/commit/62d7e1af7a0bdbd07a3436d763d995420f5a26cf))
* **deps:** update dependency eslint-plugin-jsdoc to v65.6.0 ([d6663dd](https://github.com/d-zero-dev/linters/commit/d6663dda5b6d31dfd35a78056195a8b2f6b93216))
* **deps:** update dependency lint-staged to v17.6.3 ([85ada8a](https://github.com/d-zero-dev/linters/commit/85ada8ab6b86eaf7347f440421944b235edd8bc0))
* **deps:** update dependency textlint to v16 ([6235385](https://github.com/d-zero-dev/linters/commit/62353858da276cf7bfa2d9e588d7d9915c2fc95f))
* **deps:** update dependency textlint-rule-preset-japanese to v10.1.0 ([1662b2f](https://github.com/d-zero-dev/linters/commit/1662b2f3cc2c729af6fc71845facbb2559cb7e77))
* **deps:** update dependency textlint-rule-preset-jtf-style to v3.1.0 ([4977a44](https://github.com/d-zero-dev/linters/commit/4977a447eee5e4bae18531b4b302ec25efe82630))
* **deps:** update typescript-eslint monorepo to v8.74.0 ([4285eae](https://github.com/d-zero-dev/linters/commit/4285eaec9cdef82accf2e8e091b9aa8e5cf09651))


# [6.0.0-alpha.3](https://github.com/d-zero-dev/linters/compare/v5.1.3...v6.0.0-alpha.3) (2026-11-10)

- feat(markuplint)!: upgrade to Markuplint v5 and add a JSX config ([1937221](https://github.com/d-zero-dev/linters/commit/1937221a6c5c987d77208baf3ab33371c48e2e7e))
- feat(lint-staged)!: run markuplint with --no-allow-warnings ([a9c7651](https://github.com/d-zero-dev/linters/commit/a9c7651d50045ce659fde3c75cd02336cc0ee29f))

### Bug Fixes

- **eslint-plugin:** detect Vue [@click](https://github.com/click) and v-on:click via template body visitor ([aa87919](https://github.com/d-zero-dev/linters/commit/aa87919a68909fc961ce541963ddd4f6ead76b05))
- **eslint:** restore pre-migration unicorn rule offs ([ce7bd9b](https://github.com/d-zero-dev/linters/commit/ce7bd9b40fa281f6349b9f1b1ecd4ec9c61784cb))
- **github:** install corepack explicitly for Node.js 26 CI ([34d580c](https://github.com/d-zero-dev/linters/commit/34d580c75ba22ddd7080adbc7f38abb381482f64))
- **oxlint:** drop 4 unicorn rules reintroduced as errors ([02cb1a7](https://github.com/d-zero-dev/linters/commit/02cb1a7578b0df0b48744d3f90506181d9aaa74c))
- **repo:** fix cspell ignorePaths glob matching every file ([e2b09d2](https://github.com/d-zero-dev/linters/commit/e2b09d2c8d35e12da07cddc323ec0bdd3cf5282d))

### Features

- **eslint:** auto-generate the oxlint overlap disable list ([126503b](https://github.com/d-zero-dev/linters/commit/126503b9147c6a4a5c298a3c13247851622cb509))
- **lint-staged:** switch default command mapping to oxlint and oxfmt ([28c919b](https://github.com/d-zero-dev/linters/commit/28c919b58b823934f96cbaf427181f99ce0ec8dd))
- **oxlint-plugin:** add custom oxlint rules package ([149213e](https://github.com/d-zero-dev/linters/commit/149213ec00ccd6a4be8288427d83e805df29fb73))
- **oxlint:** add shared oxlint configuration package ([a57fd53](https://github.com/d-zero-dev/linters/commit/a57fd53f9fa50897bc16cca5572124d86e9f638d))
- **oxlint:** enable rules outside the correctness category ([5522bd1](https://github.com/d-zero-dev/linters/commit/5522bd1110f16ffe6f1f6932e5a5b1874d44a77c))
- **prettier:** add astro formatting support ([1cd2949](https://github.com/d-zero-dev/linters/commit/1cd2949d4adcba9c60c148c6a0b3d91e78bc778b))
- **repo:** migrate lint pipeline from eslint/prettier to oxlint/oxfmt ([7566888](https://github.com/d-zero-dev/linters/commit/756688820b6fc7f87b887b5a1e429c6550edf5f3))

### BREAKING CHANGES

- markuplint now runs with --no-allow-warnings, so
  Markuplint warnings, including deprecation warnings for old rule
  names in a project's config, fail the commit.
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
- **stylelint-config:** add l- and p- prefixes to class naming rule ([61e8319](https://github.com/d-zero-dev/linters/commit/61e8319cea1f52a4557fc1705ca44031d1c167c2))

# [6.0.0-alpha.2](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.1...v6.0.0-alpha.2) (2026-06-24)

**Note:** Version bump only for package linters

# [6.0.0-alpha.1](https://github.com/d-zero-dev/linters/compare/v6.0.0-alpha.0...v6.0.0-alpha.1) (2026-06-24)

### Bug Fixes

- **github:** add dist-tag detection to publish workflow ([8ed2504](https://github.com/d-zero-dev/linters/commit/8ed25041e4d0ad56b0010d1ad5251f1000245a28))

### Features

- **repo:** add 7-day cooldown period for npm package releases ([fcbb62b](https://github.com/d-zero-dev/linters/commit/fcbb62bcec49eabd1ad9a48a10c0074250ee95ca))

## [5.1.3](https://github.com/d-zero-dev/linters/compare/v5.1.2...v5.1.3) (2026-10-27)

### Bug Fixes

- **markuplint:** update markuplint to 4.18.5 ([10f0c54](https://github.com/d-zero-dev/linters/commit/10f0c54a7a33869dda0b39e6b1b3897dffb1a845)), closes [markuplint/markuplint#4405](https://github.com/markuplint/markuplint/issues/4405)

## [5.1.2](https://github.com/d-zero-dev/linters/compare/v5.1.1...v5.1.2) (2026-10-27)

**Note:** Version bump only for package linters

## [5.1.1](https://github.com/d-zero-dev/linters/compare/v5.1.0...v5.1.1) (2026-10-23)

### Bug Fixes

- **deps:** disable platformAutomerge to keep Renovate direct-merge bypass ([7858ba5](https://github.com/d-zero-dev/linters/commit/7858ba53029046424c3c0c66853c43e1a6bf0569))
- **github:** add dist-tag detection to publish workflow ([8ed2504](https://github.com/d-zero-dev/linters/commit/8ed25041e4d0ad56b0010d1ad5251f1000245a28))
- **markuplint:** update markuplint to 4.18.4 ([78794eb](https://github.com/d-zero-dev/linters/commit/78794eb19d2ea19da213166da49162c709fed5c9))
- **repo:** dedupe postcss/stylelint and prevent future lockfile splits ([26080a3](https://github.com/d-zero-dev/linters/commit/26080a3d7e8f2cde274bd734059bfb41efeb6c72))
- **repo:** fix cspell ignorePaths glob matching every file ([32bdada](https://github.com/d-zero-dev/linters/commit/32bdadab79f0b718f54da45852a1a2852a494f07))
- **repo:** make grill-me template comply with textlint jtf-style ([b77c185](https://github.com/d-zero-dev/linters/commit/b77c1858f9b003cb4707048c173bd5a2e12b4d5f))
- **repo:** pin @types/node as an explicit devDependency ([8302e14](https://github.com/d-zero-dev/linters/commit/8302e14c9102b6f3106e44803e0045061357b403))
- **repo:** remove duplicate root renovate.json ([7872457](https://github.com/d-zero-dev/linters/commit/787245762c628651eadea53cca18d8236fc71b24))
- **stylelint-rules:** update css-tree to v3.2.1 and adjust value-type tests ([35183c3](https://github.com/d-zero-dev/linters/commit/35183c32fc035ca75f79c6259247843d83ea6bac))
- **stylelint-rules:** update postcss and stylelint to resolve version split ([85f25c0](https://github.com/d-zero-dev/linters/commit/85f25c0c2af6afe649c2a9d36f1b6a45ec0f3021))
- **stylelint:** update stylelint to 17.14.1 in stylelint-config ([4006d8c](https://github.com/d-zero-dev/linters/commit/4006d8c4879e3483d60fd115a16fdb596a0c7f29))

### Features

- **repo:** add 7-day cooldown period for npm package releases ([fcbb62b](https://github.com/d-zero-dev/linters/commit/fcbb62bcec49eabd1ad9a48a10c0074250ee95ca))

# [5.1.0](https://github.com/d-zero-dev/linters/compare/v5.0.0...v5.1.0) (2026-04-08)

### Bug Fixes

- **deps:** force baseline-browser-mapping to latest v2 via resolutions ([0dc70f6](https://github.com/d-zero-dev/linters/commit/0dc70f6c40243c06c35f14799d95016a9725c469))
- **deps:** update commitlint monorepo to v20.3.1 ([ee76333](https://github.com/d-zero-dev/linters/commit/ee7633346e152242751e95e45a10820ee624206c))
- **deps:** update commitlint monorepo to v20.4.1 ([23b7f7c](https://github.com/d-zero-dev/linters/commit/23b7f7c83fb140a019e663d3c58ebebc5d02248f))
- **deps:** update commitlint monorepo to v20.4.2 ([5a542b1](https://github.com/d-zero-dev/linters/commit/5a542b1b9d909189f0b2cd3c3f044af2c8d9725e))
- **deps:** update dependency @markuplint/pug-parser to v4.6.23 ([05cf701](https://github.com/d-zero-dev/linters/commit/05cf701c578232742b0e7b4f6fdc62243b365b88))
- **deps:** update dependency cspell to v9.6.0 ([630f2b9](https://github.com/d-zero-dev/linters/commit/630f2b9e83b987a3169fb9f609d2b249a160a764))
- **deps:** update dependency cspell to v9.6.4 ([0d5f6c9](https://github.com/d-zero-dev/linters/commit/0d5f6c9c7df70be40a70c468837ba015595753e0))
- **deps:** update dependency cspell to v9.7.0 ([bd3e006](https://github.com/d-zero-dev/linters/commit/bd3e0065be2e08784543a29d141b7dfefb59ef8f))
- **deps:** update dependency eslint-plugin-jsdoc to v61.7.1 ([c6acbf3](https://github.com/d-zero-dev/linters/commit/c6acbf325ec6843d9a54ed966c51152f026e1d4d))
- **deps:** update dependency eslint-plugin-jsdoc to v62 ([8d45825](https://github.com/d-zero-dev/linters/commit/8d45825034154134afd802147c7507533f50cc20))
- **deps:** update dependency eslint-plugin-jsdoc to v62.2.0 ([eb39452](https://github.com/d-zero-dev/linters/commit/eb3945257137bd23d85f6b132af01cfa235beb9c))
- **deps:** update dependency eslint-plugin-jsdoc to v62.5.4 ([bbec1ea](https://github.com/d-zero-dev/linters/commit/bbec1ead261ce9a760dea726a2e8771066a895bc))
- **deps:** update dependency eslint-plugin-jsdoc to v62.7.1 ([6a4d1a5](https://github.com/d-zero-dev/linters/commit/6a4d1a53454a4da52c74981671db7da3fc530ada))
- **deps:** update dependency eslint-plugin-regexp to v3 ([e3fa315](https://github.com/d-zero-dev/linters/commit/e3fa31542968f77022dc446be80463b93546278e))
- **deps:** update dependency eslint-plugin-unicorn to v63 ([e745810](https://github.com/d-zero-dev/linters/commit/e745810e20f51683ad646e4e5cc5cac69291b0b3))
- **deps:** update dependency globals to v17.3.0 ([347154a](https://github.com/d-zero-dev/linters/commit/347154af85bc89cba52f26489fca7e3331ebd89b))
- **deps:** update dependency lint-staged to v16.3.1 ([4cfe16b](https://github.com/d-zero-dev/linters/commit/4cfe16b18cffe3a4db93ee0e998d6491bf0eadd2))
- **deps:** update dependency prettier to v3.8.0 ([0075d79](https://github.com/d-zero-dev/linters/commit/0075d79dd6f36e99e8e8c1dde8e7f03e9cc9c721))
- **deps:** update dependency prettier to v3.8.1 ([18b055a](https://github.com/d-zero-dev/linters/commit/18b055a4e4ae3556e2391a528188efe8097944c4))
- **deps:** update dependency stylelint to v17.1.1 ([fd14203](https://github.com/d-zero-dev/linters/commit/fd1420384b30c789703dfcf6ae3f3b38b53781e4))
- **deps:** update dependency stylelint to v17.4.0 ([ef4ac21](https://github.com/d-zero-dev/linters/commit/ef4ac216ca965879a5846bf3f3d632d547aa972f))
- **deps:** update dependency stylelint-config-recess-order to v7.5.0 ([12db617](https://github.com/d-zero-dev/linters/commit/12db617954322b990a628a8dd99292099175c13f))
- **deps:** update dependency stylelint-config-recess-order to v7.6.1 ([a23c131](https://github.com/d-zero-dev/linters/commit/a23c131ba0a4df238a3356378023a445bcca8ba1))
- **deps:** update dependency stylelint-config-standard to v40 ([641339e](https://github.com/d-zero-dev/linters/commit/641339edc75719700afa10e5779e46b68a057e76))
- **deps:** update dependency stylelint-scss to v7 ([db97c87](https://github.com/d-zero-dev/linters/commit/db97c876b691cee89bc22121f1596b52e82fc9c3))
- **deps:** update dependency stylelint-use-logical to v2.1.3 ([8689c15](https://github.com/d-zero-dev/linters/commit/8689c1525ca652d36162da86b62ae2e8367e9845))
- **deps:** update dependency textlint to v15.5.1 ([1bd06d8](https://github.com/d-zero-dev/linters/commit/1bd06d882386aa6e7672a3c364562c3ac4d02deb))
- **deps:** update dependency textlint to v15.5.2 ([2cbb82a](https://github.com/d-zero-dev/linters/commit/2cbb82a612d896472e366a53a138b1126ddf608b))
- **deps:** update dependency typescript-eslint to v8.53.0 ([328c029](https://github.com/d-zero-dev/linters/commit/328c0296094d7a57fbe802428069fbc9d40cc6a2))
- **deps:** update dependency typescript-eslint to v8.53.1 ([7c00190](https://github.com/d-zero-dev/linters/commit/7c0019058e7976bb1c0963018b4a0db7030e43dc))
- **deps:** update dependency typescript-eslint to v8.54.0 ([dce3323](https://github.com/d-zero-dev/linters/commit/dce3323dbed2cd9e6e19af6c0ace6ea92df127dc))
- **deps:** update dependency typescript-eslint to v8.56.1 ([b5ef9a3](https://github.com/d-zero-dev/linters/commit/b5ef9a3e69aa298b93bb034a278c48721114b449))
- **deps:** update eslint monorepo to v9.39.3 ([9ed8727](https://github.com/d-zero-dev/linters/commit/9ed8727b3f82696dfb64ece91f8faa8ab296e045))
- **eslint-plugin:** allow jQuery .click() without arguments as programmatic click execution ([afcd9fa](https://github.com/d-zero-dev/linters/commit/afcd9fae568ab51ec043e79668c4d7794ef96848))
- **eslint:** avoid false positives for non-jQuery .click() calls ([901c810](https://github.com/d-zero-dev/linters/commit/901c8105d419a8ba52e5c9204e671d8960b67d26))
- **markuplint:** correct command attribute value from toggle to toggle-popover ([a5a5813](https://github.com/d-zero-dev/linters/commit/a5a5813d06222f8a2b95fddbed08401071a509ad))
- **markuplint:** simplify popovertarget rule and add popovertargetaction rule ([ffab813](https://github.com/d-zero-dev/linters/commit/ffab813fefafc4f6352cbfdb0976861f580b4dd0))
- **stylelint-rules:** remove unnecessary props ([9d12f6f](https://github.com/d-zero-dev/linters/commit/9d12f6fc67604a73d9e333bbbb784553996f558b))

### Features

- add documentation and guidelines for commands and skills in the repository ([71a8f53](https://github.com/d-zero-dev/linters/commit/71a8f53bbaf410e16620bffbeb888da1ada83a6d))
- **eslint-plugin:** add new package with no-click-event rule ([692651c](https://github.com/d-zero-dev/linters/commit/692651cce7a78bf09872201a09f70ec3a84bda5e))
- **eslint:** integrate no-click-event rule from @d-zero/eslint-plugin ([ec97518](https://github.com/d-zero-dev/linters/commit/ec9751895b0086265bee0e418f67ffc3becd94e1))
- **markuplint:** require command attribute on button elements ([bf12f7d](https://github.com/d-zero-dev/linters/commit/bf12f7d4ab0bffef3e07a230dd8c63adb70e60aa))
- **stylelint:** stylelint v17アップデートに伴うSASS構文の`&`連結の禁止 ([6cdcc87](https://github.com/d-zero-dev/linters/commit/6cdcc87b080a9be55520b06cd3d72e01f798977d))

# [5.0.0](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.76...v5.0.0) (2026-01-05)

### Bug Fixes

- **deps:** update commitlint monorepo to v20.3.0 ([fb1ff30](https://github.com/d-zero-dev/linters/commit/fb1ff30d9d84de5ad5e0324b3b077a28bd44da87))
- **deps:** update dependency globals to v17 ([949a2c0](https://github.com/d-zero-dev/linters/commit/949a2c06ecb9d2d94fc35ab48612aacf25173c5a))
- **deps:** update dependency stylelint-order to v7.0.1 ([3e2009c](https://github.com/d-zero-dev/linters/commit/3e2009c1f2495cd6d54e33180071e6826c672896))
- **deps:** update dependency stylelint-scss to v6.14.0 ([d069d21](https://github.com/d-zero-dev/linters/commit/d069d21187f29868f88e0b554fa1027ed1839a23))
- **deps:** update dependency typescript-eslint to v8.51.0 ([0a2c092](https://github.com/d-zero-dev/linters/commit/0a2c092a27d1d1c2e21ac99097d650cdabcfe025))

### Features

- **stylelint-rules:** position: fixed/sticky を禁止対象に追加し、禁止プロパティの管理方法を改善 ([1ddfd1c](https://github.com/d-zero-dev/linters/commit/1ddfd1cc39243a286af3d33ee172b72777d97688))
- **stylelint-rules:** コンポーネントルート禁止プロパティルールを追加 ([74670f3](https://github.com/d-zero-dev/linters/commit/74670f3fc576b398cfb298203ca5b6833623edf0)), closes [#614](https://github.com/d-zero-dev/linters/issues/614)

# [5.0.0-alpha.76](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.75...v5.0.0-alpha.76) (2025-12-18)

### Bug Fixes

- **deps:** update dependency eslint-plugin-jsdoc to v61.5.0 ([64ef477](https://github.com/d-zero-dev/linters/commit/64ef4771de0a25f69db846551f0c098358d774e1))
- **deps:** update dependency typescript-eslint to v8.50.0 ([5018cd5](https://github.com/d-zero-dev/linters/commit/5018cd5f26bb98e97a7003e423e4cd9ef461c3cc))
- **deps:** update eslint monorepo to v9.39.2 ([18f6549](https://github.com/d-zero-dev/linters/commit/18f65497b11671c61ea28499533fc466c1c50d03))

# [5.0.0-alpha.75](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.74...v5.0.0-alpha.75) (2025-12-11)

### Bug Fixes

- **cz:** handle missing package.json files in monorepo-scopes ([ae44ba0](https://github.com/d-zero-dev/linters/commit/ae44ba01994021158f7d832ed553f1998aea56ae))
- **deps:** update commitlint monorepo to v20.2.0 ([d35a651](https://github.com/d-zero-dev/linters/commit/d35a651a25369c7844f987399f00409684a79b6c))
- **deps:** update dependency cspell to v9.4.0 ([3d57101](https://github.com/d-zero-dev/linters/commit/3d57101e5b984f859c798ad306706fd8e937ad58))
- **deps:** update dependency postcss-selector-parser to v7.1.1 ([72cf58e](https://github.com/d-zero-dev/linters/commit/72cf58ef7eb8d05b68e2738e4aefcbd4f7874e0f))
- **deps:** update dependency prettier to v3.7.4 ([9e5c5ed](https://github.com/d-zero-dev/linters/commit/9e5c5ed9bb2bb020ecefd1473dee5cab848ec2d2))
- **deps:** update dependency stylelint to v16.26.1 ([c98e71c](https://github.com/d-zero-dev/linters/commit/c98e71c89675256d891fb1037f8ba28b78e4589e))
- **deps:** update dependency stylelint-scss to v6.13.0 ([a15c58c](https://github.com/d-zero-dev/linters/commit/a15c58cf3b905528dc405cbb9953cde98f576d0c))
- **deps:** update dependency textlint to v15.5.0 ([85344b7](https://github.com/d-zero-dev/linters/commit/85344b70ab56a54a5ca228a1ef65d14bc45c74b3))
- **deps:** update dependency typescript-eslint to v8.49.0 ([1eb1c96](https://github.com/d-zero-dev/linters/commit/1eb1c965fc75a551c81c7094d5da01c41168ef08))

# [5.0.0-alpha.74](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.73...v5.0.0-alpha.74) (2025-11-25)

### Bug Fixes

- **deps:** update commitlint monorepo to v20 ([43dcbf0](https://github.com/d-zero-dev/linters/commit/43dcbf0c827c5df9468959bb0e5f1d8a90672b3e))
- **deps:** update dependency @markuplint/pug-parser to v4.6.22 ([03df4cf](https://github.com/d-zero-dev/linters/commit/03df4cf81d7756ee9e4b342308e85e937ae0c791))
- **deps:** update dependency cspell to v9.3.2 ([9bf36de](https://github.com/d-zero-dev/linters/commit/9bf36de8c448c2478ed60decd82ae9da91b941ac))
- **deps:** update dependency eslint-plugin-jsdoc to v61 ([1579cd8](https://github.com/d-zero-dev/linters/commit/1579cd84dcd5d06736334814b08017dfc7c3a3be))
- **deps:** update dependency eslint-plugin-jsdoc to v61.4.1 ([e32936f](https://github.com/d-zero-dev/linters/commit/e32936f0a3db29e01b7d008e6f084acf968c54ff))
- **deps:** update dependency eslint-plugin-unicorn to v62 ([95348ae](https://github.com/d-zero-dev/linters/commit/95348ae3be8513a9f5c69dc9e08e256f03abde6c))
- **deps:** update dependency globals to v16.5.0 ([1da83ce](https://github.com/d-zero-dev/linters/commit/1da83ce09287f4268e6c6f18e3ff19c1281ff3df))
- **deps:** update dependency lint-staged to v16.2.7 ([1f69502](https://github.com/d-zero-dev/linters/commit/1f69502b7a798e569a63b5dae014294d5268fa80))
- **deps:** update dependency markuplint to v4.14.0 ([01e40dc](https://github.com/d-zero-dev/linters/commit/01e40dcfbcc816e31950884177169d9dbfd61521))
- **deps:** update dependency stylelint to v16.26.0 ([801487c](https://github.com/d-zero-dev/linters/commit/801487c87ce23ace175547a7d5e0c96501997f4d))
- **deps:** update dependency textlint to v15.4.0 ([6bf174c](https://github.com/d-zero-dev/linters/commit/6bf174c2b4acbee256a3e0abf4d61a13f2374c9f))
- **deps:** update dependency typescript-eslint to v8.47.0 ([21189dd](https://github.com/d-zero-dev/linters/commit/21189ddabe27351764931fb6f0783e537e2c95c0))
- **deps:** update dependency typescript-eslint to v8.48.0 ([e763327](https://github.com/d-zero-dev/linters/commit/e763327c6a60db260615235669f7b5aa7652192a))
- **deps:** update eslint monorepo to v9.39.1 ([66b8f57](https://github.com/d-zero-dev/linters/commit/66b8f57f0fd65174a98e425776e7131c35a51930))
- **lint-staged:** change JSDoc param type from any to string ([ec977b7](https://github.com/d-zero-dev/linters/commit/ec977b786c550b606ae2167f9e70953967ac7417))

# [5.0.0-alpha.73](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.72...v5.0.0-alpha.73) (2025-10-17)

### Bug Fixes

- **deps:** update dependency globals to v16.4.0 ([ffe4726](https://github.com/d-zero-dev/linters/commit/ffe4726a883fb38b70d1484982800b64fc380082))
- **deps:** update dependency textlint to v15.2.3 ([102a968](https://github.com/d-zero-dev/linters/commit/102a968ac297ff9b8bc169b08b6cbbc27fd7cfee))
- **deps:** update dependency textlint-rule-preset-jtf-style to v3.0.3 ([3505d47](https://github.com/d-zero-dev/linters/commit/3505d473f911ba96d8a89efa9b6b65c4498455a0))

### Features

- **linters:** remove @d-zero/linters package ([6084e34](https://github.com/d-zero-dev/linters/commit/6084e34ff9044378b10c355501bb9d8b4d123127))
- **prettier-config:** make @prettier/plugin-pug optional ([b22af19](https://github.com/d-zero-dev/linters/commit/b22af190ddf071575d78fdb42e49d4ddbea7e091))

# [5.0.0-alpha.72](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.71...v5.0.0-alpha.72) (2025-10-17)

### Bug Fixes

- **deps:** update dependency cspell to v9.2.1 ([4962b1b](https://github.com/d-zero-dev/linters/commit/4962b1b7c76c57cb1307bc217ccb71ea2107dc64))
- **deps:** update dependency eslint-plugin-jsdoc to v54.7.0 ([02583ea](https://github.com/d-zero-dev/linters/commit/02583ea03212efc9ee687cdf102cef6391bf71f0))
- **deps:** update dependency lint-staged to v16.2.4 ([67c574e](https://github.com/d-zero-dev/linters/commit/67c574ed74641751c66478eea8cf2d9768486766))
- **deps:** update dependency stylelint-config-recess-order to v7.4.0 ([f4453cb](https://github.com/d-zero-dev/linters/commit/f4453cb1feb5132c452aa65826e49d6c7c28f8ea))
- **deps:** update dependency stylelint-config-standard to v39.0.1 ([b477824](https://github.com/d-zero-dev/linters/commit/b4778240232e0f9d6f4f47d4458999157425369e))
- **deps:** update dependency typescript-eslint to v8.46.1 ([fae66c1](https://github.com/d-zero-dev/linters/commit/fae66c15173be1fbb273c449f35ca3133a48e04c))
- **deps:** update eslint monorepo to v9.37.0 ([bbd7a38](https://github.com/d-zero-dev/linters/commit/bbd7a385fbeab88e9b886e86fd8fc76def050913))

# [5.0.0-alpha.71](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.70...v5.0.0-alpha.71) (2025-08-25)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.21 ([39349e1](https://github.com/d-zero-dev/linters/commit/39349e18253a10edb26934a514b411c8b046b9ac))
- **deps:** update dependency cz-customizable to v7.5.1 ([b1161c7](https://github.com/d-zero-dev/linters/commit/b1161c77b9dfc467a12328e9248ede168e5cf2c0))
- **deps:** update dependency eslint-plugin-jsdoc to v54.1.1 ([7fcea5c](https://github.com/d-zero-dev/linters/commit/7fcea5c95fd3af1fbfc21f8fa63f3d4c209f756c))
- **deps:** update dependency markuplint to v4.13.1 ([21c8c02](https://github.com/d-zero-dev/linters/commit/21c8c02874da896a53b255b16c4d77837903f4a2))
- **deps:** update dependency textlint to v15.2.2 ([3d4b9f8](https://github.com/d-zero-dev/linters/commit/3d4b9f81b0537a69441867cc1ca73d87b6ed29b9))
- **deps:** update dependency typescript-eslint to v8.40.0 ([5952ffb](https://github.com/d-zero-dev/linters/commit/5952ffb411e81599d6c2b08e8910db91bdc9b3f9))
- **deps:** update eslint monorepo to v9.34.0 ([3b02422](https://github.com/d-zero-dev/linters/commit/3b024222d721d711e571187cc889ea1522b4f910))

# [5.0.0-alpha.70](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.69...v5.0.0-alpha.70) (2025-08-13)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.20 ([1f27fd2](https://github.com/d-zero-dev/linters/commit/1f27fd28b3600f26b0e63bf28a9cf7e57e8323e0))
- **deps:** update dependency @prettier/plugin-pug to v3.4.2 ([bd6c940](https://github.com/d-zero-dev/linters/commit/bd6c9408c726e5fe2a374f94e5fcfb610be790ab))
- **deps:** update dependency cspell to v9.2.0 ([7f50820](https://github.com/d-zero-dev/linters/commit/7f508205f92b26c6c1df0aa3968be51a87ff1ffd))
- **deps:** update dependency eslint-plugin-jsdoc to v51.4.1 ([47e1a05](https://github.com/d-zero-dev/linters/commit/47e1a051ba6733d647164bfc612e2f850e901d60))
- **deps:** update dependency eslint-plugin-regexp to v2.10.0 ([2b4167d](https://github.com/d-zero-dev/linters/commit/2b4167d1c445f2fdfadb325c551ef53806ea672d))
- **deps:** update dependency eslint-plugin-unicorn to v60 ([67f1edd](https://github.com/d-zero-dev/linters/commit/67f1edd7dba54e888bce369a8c2807f619b1d93b))
- **deps:** update dependency lint-staged to v16.1.5 ([0aac941](https://github.com/d-zero-dev/linters/commit/0aac94144d6ef1475e5c2b9a2491cef21f21db36))
- **deps:** update dependency stylelint to v16.23.1 ([b11b76c](https://github.com/d-zero-dev/linters/commit/b11b76cfab4ec4d73541b23152ebba20ee4d0345))
- **deps:** update dependency stylelint-config-standard to v39 ([4a3e7f2](https://github.com/d-zero-dev/linters/commit/4a3e7f249a9719870c6daa806e89b142c55b6fc9))
- **deps:** update dependency textlint to v15.2.1 ([fdfebcc](https://github.com/d-zero-dev/linters/commit/fdfebccedf2172a76209afd2bd5f2c799104e667))
- **deps:** update dependency typescript-eslint to v8.39.1 ([3f4ca1f](https://github.com/d-zero-dev/linters/commit/3f4ca1ffc67af99fc460d9bafc9dfb3ce9bc7a60))
- **deps:** update eslint monorepo to v9.33.0 ([a81dddb](https://github.com/d-zero-dev/linters/commit/a81dddbbfa713f4f0c3ebc8494d3f8ac47542d6e))

### Features

- **stylelint:** add consistent comment and rule spacing rules ([d5d7d39](https://github.com/d-zero-dev/linters/commit/d5d7d39c574e00cbca37077ed2e1aad9e99d37ca))
- **stylelint:** migrate to recommended config and improve comment spacing ([9263f2d](https://github.com/d-zero-dev/linters/commit/9263f2d23250391d097d183d2a0612ab83a5f09f))

# [5.0.0-alpha.69](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.68...v5.0.0-alpha.69) (2025-07-16)

### Bug Fixes

- **deps:** update dependency cspell to v9.1.5 ([c5d5c4b](https://github.com/d-zero-dev/linters/commit/c5d5c4be0d3e2fed11ff36c53facb5d7e275de03))
- **deps:** update dependency eslint-plugin-jsdoc to v51.4.0 ([2a74ded](https://github.com/d-zero-dev/linters/commit/2a74ded0b0fac6b8eaff52dcdf08a940a6dee844))
- **deps:** update dependency typescript-eslint to v8.37.0 ([4a12a76](https://github.com/d-zero-dev/linters/commit/4a12a7601712faa273750acf3cf8359f4650b98f))
- **deps:** update eslint monorepo to v9.31.0 ([5750fc3](https://github.com/d-zero-dev/linters/commit/5750fc3cd1d69f2b5f2a7a2300a43ae9f6d26efb))
- **markuplint:** add exclusions for image src naming rules ([ae266d7](https://github.com/d-zero-dev/linters/commit/ae266d796e82b6ad459bd4954cadfb2c23c8708a))

# [5.0.0-alpha.68](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.67...v5.0.0-alpha.68) (2025-07-11)

### Bug Fixes

- **deps:** update dependency cspell to v9.1.3 ([970c26a](https://github.com/d-zero-dev/linters/commit/970c26a62227ad14837569a6adfe086d7eb6e9b8))
- **deps:** update dependency eslint-plugin-import-x to v4.16.1 ([47c26ba](https://github.com/d-zero-dev/linters/commit/47c26ba38d1fb7ebd55ada18a1026f7ff2350cc4))
- **deps:** update dependency eslint-plugin-jsdoc to v51.3.3 ([44c39d2](https://github.com/d-zero-dev/linters/commit/44c39d2f6ab7ed7e2a6288ca6a61a8a083c47953))
- **deps:** update dependency eslint-plugin-jsdoc to v51.3.4 ([d510ac2](https://github.com/d-zero-dev/linters/commit/d510ac262304f06d30b80577b50736eac2ebaab6))
- **deps:** update dependency globals to v16.3.0 ([412ca20](https://github.com/d-zero-dev/linters/commit/412ca20220eee69596bd274d5d2a1c5d749bacd0))
- **deps:** update dependency prettier to v3.6.2 ([a8ef456](https://github.com/d-zero-dev/linters/commit/a8ef456a853b4332bca101af69159bb96edb7063))
- **deps:** update dependency stylelint to v16.21.1 ([d56b2ca](https://github.com/d-zero-dev/linters/commit/d56b2ca65807481f5b623d1bdad2122cbc5d4cb1))
- **deps:** update dependency textlint to v15.1.0 ([02aa453](https://github.com/d-zero-dev/linters/commit/02aa4535a0e7a876e702d320dd0610e3968945d0))
- **deps:** update dependency textlint to v15.1.1 ([f33da60](https://github.com/d-zero-dev/linters/commit/f33da60ccfc4cc996ce5061dfe1714d55ecaf258))
- **deps:** update dependency textlint to v15.2.0 ([55df05b](https://github.com/d-zero-dev/linters/commit/55df05b59cc9a4ec46e5e2a8d00d80140f107081))
- **deps:** update dependency typescript-eslint to v8.35.1 ([fcbe7c7](https://github.com/d-zero-dev/linters/commit/fcbe7c7eaceecae6a1548add769a2218ef73f86c))
- **deps:** update dependency typescript-eslint to v8.36.0 ([2531b5a](https://github.com/d-zero-dev/linters/commit/2531b5af412dc9c21975236a51da3df4b238e949))
- **deps:** update eslint monorepo to v9.30.1 ([1a6b7d2](https://github.com/d-zero-dev/linters/commit/1a6b7d2eb36826bc9c441d4959e51c300ca05839))
- **prettier:** resolve plugin loading in deep node_modules ([8e0a91f](https://github.com/d-zero-dev/linters/commit/8e0a91f02fd912a3c1e27f99e5230e4d1f0f9685))

# [5.0.0-alpha.67](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.66...v5.0.0-alpha.67) (2025-06-26)

### Bug Fixes

- **prettier:** update files pattern to include all JS files ([5249894](https://github.com/d-zero-dev/linters/commit/5249894b5e3406192f0575956ea2078c415e0075))

# [5.0.0-alpha.66](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.65...v5.0.0-alpha.66) (2025-06-26)

### Bug Fixes

- **deps:** update dependency cspell to v9.1.2 ([940cdcb](https://github.com/d-zero-dev/linters/commit/940cdcb595bf96a74691db5e02bf49dc824d3b55))
- **deps:** update dependency eslint-plugin-import-x to v4.16.0 ([634038f](https://github.com/d-zero-dev/linters/commit/634038f936ff850936224667d4b6cb327fcfbe49))
- **deps:** update dependency eslint-plugin-jsdoc to v51 ([0cdc65c](https://github.com/d-zero-dev/linters/commit/0cdc65c84c79c0e6d0e333e594249d737d5483fa))
- **deps:** update dependency eslint-plugin-jsdoc to v51.0.3 ([f085e61](https://github.com/d-zero-dev/linters/commit/f085e6183f4ba823eccbd9ab1e137f7b90592aeb))
- **deps:** update dependency eslint-plugin-jsdoc to v51.2.3 ([b81a80f](https://github.com/d-zero-dev/linters/commit/b81a80f0df07a1feb790ab84fc458ca3b20d8f7a))
- **deps:** update dependency prettier to v3.6.1 ([9b7dc9d](https://github.com/d-zero-dev/linters/commit/9b7dc9d6ed58bb096d4ecdefe50a7e77cd14f5a1))
- **deps:** update dependency stylelint to v16.21.0 ([6f391fd](https://github.com/d-zero-dev/linters/commit/6f391fddf1b18ce72e544366c8b791b7c8dc05f6))
- **deps:** update dependency stylelint-config-recess-order to v7 ([7e8e87b](https://github.com/d-zero-dev/linters/commit/7e8e87bee2458ba918e63972c943a5bfa72f13ba))
- **deps:** update dependency textlint to v15 ([d3b03cf](https://github.com/d-zero-dev/linters/commit/d3b03cffd3e29f19ede75dd81a1d3429eb729879))
- **deps:** update dependency typescript-eslint to v8.34.1 ([4a0bd13](https://github.com/d-zero-dev/linters/commit/4a0bd13b9d78c147cfa69f06eab7cd36bd86c632))
- **deps:** update dependency typescript-eslint to v8.35.0 ([ac57229](https://github.com/d-zero-dev/linters/commit/ac57229433d00f03adf7acc359301806af452b33))

# [5.0.0-alpha.65](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.64...v5.0.0-alpha.65) (2025-06-16)

### Bug Fixes

- **deps:** update eslint monorepo to v9.29.0 ([2685a72](https://github.com/d-zero-dev/linters/commit/2685a72c77889608248ef206686ddc13d87e21c5))
- **stylelint-rules:** unify allowMultipleSelectors logic in component rule ([5aeaf3d](https://github.com/d-zero-dev/linters/commit/5aeaf3daf047b83500144bc5fefa55353d4a1053))
- **stylelint-rules:** validate all rules instead of first rule only in component rule ([6741d65](https://github.com/d-zero-dev/linters/commit/6741d6513f4b61fad25f3db9e7042cf413b708ad))

# [5.0.0-alpha.64](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.63...v5.0.0-alpha.64) (2025-06-16)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.8.1 ([60ca4a6](https://github.com/d-zero-dev/linters/commit/60ca4a68f2d17142fd6ede00d6a2b424aa13bc57))
- **deps:** update dependency @prettier/plugin-pug to v3.4.0 ([e0ae0f1](https://github.com/d-zero-dev/linters/commit/e0ae0f13a1e71997d4c6d3c75fa8e09ef6e85b43))
- **deps:** update dependency cspell to v8.19.4 ([c3ba205](https://github.com/d-zero-dev/linters/commit/c3ba2053f08bc7e9e220da5e5730455fcc0fdadc))
- **deps:** update dependency cspell to v9 ([af4c3c9](https://github.com/d-zero-dev/linters/commit/af4c3c90439b5b724c2b8757a74ca38661bed11f))
- **deps:** update dependency cspell to v9.0.1 ([b22669d](https://github.com/d-zero-dev/linters/commit/b22669dc8422e4c4da6c56ad956c2789de5b0558))
- **deps:** update dependency cspell to v9.0.2 ([24f53fe](https://github.com/d-zero-dev/linters/commit/24f53fe70c2e9b53f9b3b217cf3184b6bd252911))
- **deps:** update dependency cspell to v9.1.1 ([7f6b98f](https://github.com/d-zero-dev/linters/commit/7f6b98f750473c7eeff032c29ae1cc2bcb24f718))
- **deps:** update dependency eslint-plugin-import-x to v4.12.2 ([0ddc7b2](https://github.com/d-zero-dev/linters/commit/0ddc7b2d31b4aa586aed6a6919480f180613775d))
- **deps:** update dependency eslint-plugin-import-x to v4.15.0 ([2e1778a](https://github.com/d-zero-dev/linters/commit/2e1778a4bf853849730e120aa64bd27fd3c384ee))
- **deps:** update dependency eslint-plugin-import-x to v4.15.2 ([eea7d5c](https://github.com/d-zero-dev/linters/commit/eea7d5cad668e1290920e29fbe679dc443348ecc))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.14 ([a2d070c](https://github.com/d-zero-dev/linters/commit/a2d070cb0fd0c1eea6ba50b79246817e6ff7f286))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.17 ([33ed486](https://github.com/d-zero-dev/linters/commit/33ed4868adbeda2bfbacef5515863e330ee737cf))
- **deps:** update dependency eslint-plugin-jsdoc to v50.7.1 ([8506104](https://github.com/d-zero-dev/linters/commit/850610468e5674d3d9729cf308c7173d3010eff9))
- **deps:** update dependency eslint-plugin-jsdoc to v50.8.0 ([13bfc14](https://github.com/d-zero-dev/linters/commit/13bfc14100d78458051f7a923a8f6a2b1e3ff643))
- **deps:** update dependency eslint-plugin-regexp to v2.8.0 ([4eb5cb0](https://github.com/d-zero-dev/linters/commit/4eb5cb00c3dd7d435c403812cc233836606de609))
- **deps:** update dependency eslint-plugin-regexp to v2.9.0 ([cd15900](https://github.com/d-zero-dev/linters/commit/cd15900f10035c99d4ff05f5ca01e8fed5166dde))
- **deps:** update dependency eslint-plugin-unicorn to v59.0.1 ([c57171b](https://github.com/d-zero-dev/linters/commit/c57171b39bdedfc1cd476c6faa44d764d7d428b0))
- **deps:** update dependency globals to v16.1.0 ([3d99ffa](https://github.com/d-zero-dev/linters/commit/3d99ffa183f460739169096f57dce3e014dc9002))
- **deps:** update dependency globals to v16.2.0 ([27c3006](https://github.com/d-zero-dev/linters/commit/27c30067799e22023fb65cda3da43c7ede4717dd))
- **deps:** update dependency lint-staged to v15.5.2 ([ef8727c](https://github.com/d-zero-dev/linters/commit/ef8727c68cabd59a8bcc5fb2b13ad9c619b8d81d))
- **deps:** update dependency lint-staged to v16 ([9bbc78f](https://github.com/d-zero-dev/linters/commit/9bbc78fd403732247a5d98aa9b28b2673017d2b1))
- **deps:** update dependency lint-staged to v16.1.0 ([bcc4463](https://github.com/d-zero-dev/linters/commit/bcc4463facc882e53f28c33e1fae2f20a9bfd0b3))
- **deps:** update dependency lint-staged to v16.1.2 ([2de3535](https://github.com/d-zero-dev/linters/commit/2de353567569603e9fcbc1613fbac2abb8004b3b))
- **deps:** update dependency stylelint to v16.20.0 ([67ad4e2](https://github.com/d-zero-dev/linters/commit/67ad4e2c04a2b275e1312340e7db468fb3fb168b))
- **deps:** update dependency stylelint-config-recess-order to v6.1.0 ([66fb671](https://github.com/d-zero-dev/linters/commit/66fb671ee1408e004d649ab501daf198eb0e7c97))
- **deps:** update dependency stylelint-order to v7 ([1ae1e5d](https://github.com/d-zero-dev/linters/commit/1ae1e5d4b66136de3ec6fd2acbc032445ccfe69a))
- **deps:** update dependency stylelint-scss to v6.12.0 ([34da5bc](https://github.com/d-zero-dev/linters/commit/34da5bca6553b599503bf3c724c833d547d4809b))
- **deps:** update dependency stylelint-scss to v6.12.1 ([b47dd16](https://github.com/d-zero-dev/linters/commit/b47dd16e46a95a6b79491432ef86eaefd730de80))
- **deps:** update dependency textlint to v14.7.1 ([d10980b](https://github.com/d-zero-dev/linters/commit/d10980bdf60d45052864a4f23449bbf1051e4738))
- **deps:** update dependency textlint to v14.7.2 ([c566db8](https://github.com/d-zero-dev/linters/commit/c566db84ac5e8e8c2a6fda5745c3b00248fdd8b5))
- **deps:** update dependency textlint to v14.8.4 ([16e19de](https://github.com/d-zero-dev/linters/commit/16e19de34c41140e9dac15fb7efe7c3480f3c8ff))
- **deps:** update dependency typescript-eslint to v8.32.0 ([be2a48e](https://github.com/d-zero-dev/linters/commit/be2a48ee071d5d816fac3ff661595b918df16a48))
- **deps:** update dependency typescript-eslint to v8.32.1 ([fd8e6fc](https://github.com/d-zero-dev/linters/commit/fd8e6fc3ba94846f594d8cf52e568dcef2624771))
- **deps:** update dependency typescript-eslint to v8.33.0 ([3ccd46f](https://github.com/d-zero-dev/linters/commit/3ccd46f72a81804df15901aad5041e548dfa9750))
- **deps:** update dependency typescript-eslint to v8.33.1 ([ee54071](https://github.com/d-zero-dev/linters/commit/ee540711233686410f278e0833932b1fed554fa6))
- **deps:** update dependency typescript-eslint to v8.34.0 ([79a8b1c](https://github.com/d-zero-dev/linters/commit/79a8b1cc399c23c5d7e461b0ecbfada57c6c82e1))
- **deps:** update eslint monorepo to v9.26.0 ([cb11c1c](https://github.com/d-zero-dev/linters/commit/cb11c1cdb5881ac5f4a2926070fd2276fe20ff72))
- **deps:** update eslint monorepo to v9.27.0 ([0b18552](https://github.com/d-zero-dev/linters/commit/0b185529a936fc51beb1773b5e873db73238eb8b))
- **deps:** update eslint monorepo to v9.28.0 ([0e58a59](https://github.com/d-zero-dev/linters/commit/0e58a59b820a5024617609820ab5b0a6a48df610))
- **eslint:** replace eslint-plugin-import with eslint-plugin-import-x ([bf69c2d](https://github.com/d-zero-dev/linters/commit/bf69c2d78913dbc701bc1a7baeb14cc7e11ea99a))
- **eslint:** update deprecated unicorn plugin config ([efe1548](https://github.com/d-zero-dev/linters/commit/efe15483b9d41b45026a2af03d2385718389631f))
- **stylelint-rules:** replace default import with named import for postcss ([8d5669e](https://github.com/d-zero-dev/linters/commit/8d5669ef2ada07f572c66af0167034ec576d4707))

### Features

- **stylelint-rules:** support CSS files with component element class validation ([7a3b4d8](https://github.com/d-zero-dev/linters/commit/7a3b4d872085f2f5885dd5871ea291c806987b4a))

# [5.0.0-alpha.63](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.62...v5.0.0-alpha.63) (2025-04-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.19 ([48fba42](https://github.com/d-zero-dev/linters/commit/48fba426cebc7d3905788b8ad5ec245f27100072))
- **deps:** update dependency @prettier/plugin-pug to v3.3.0 ([57c842e](https://github.com/d-zero-dev/linters/commit/57c842e7848ec9d88ca2b74d1d13ae3784d6904d))
- **deps:** update dependency cspell to v8.19.3 ([31ca2bb](https://github.com/d-zero-dev/linters/commit/31ca2bb919bf19369ef07ed38138c60f9a9c5124))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.11 ([2b0800d](https://github.com/d-zero-dev/linters/commit/2b0800d0ce62a7aa60c8afef2bf107b59630ce1b))
- **deps:** update dependency stylelint to v16.16.0 ([dd9366f](https://github.com/d-zero-dev/linters/commit/dd9366f4957bbedf0d90234e5366fe28cd42c7fd))
- **deps:** update dependency stylelint to v16.19.1 ([c7b2748](https://github.com/d-zero-dev/linters/commit/c7b27481e89e66498f7508261dc2980886632bdd))
- **deps:** update dependency textlint to v14.6.0 ([a7b1e28](https://github.com/d-zero-dev/linters/commit/a7b1e288cc52fe34cd723ff2990f3a13d0ab7dd3))
- **deps:** update dependency typescript-eslint to v8.31.0 ([aa3c963](https://github.com/d-zero-dev/linters/commit/aa3c963d7567ba57ff222ca1a5713043bc2b53d4))
- **deps:** update eslint monorepo to v9.25.1 ([6c1677a](https://github.com/d-zero-dev/linters/commit/6c1677a96633f3923c4deb00579383d259006f46))
- **repo:** remove .clinerules from prettier script ([06249ec](https://github.com/d-zero-dev/linters/commit/06249ec708a7978e258e2298f8e27374cc9bcb69))

# [5.0.0-alpha.62](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.61...v5.0.0-alpha.62) (2025-03-14)

### Bug Fixes

- **deps:** update dependency lint-staged to v15.5.0 ([b04c6cc](https://github.com/d-zero-dev/linters/commit/b04c6cc498ae95755dd7845d60e9ec4ae248e5cc))

### Features

- **prettier:** add support for .clinerules files ([ae2b7e9](https://github.com/d-zero-dev/linters/commit/ae2b7e9151559bfb701cb2ebd378d2a64088c91a))
- **repo:** add .clinerules file ([c180d31](https://github.com/d-zero-dev/linters/commit/c180d31ac35a8156936ac572e5eac38bee7fb1e6))

# [5.0.0-alpha.61](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.60...v5.0.0-alpha.61) (2025-03-12)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.8.0 ([84f87a0](https://github.com/d-zero-dev/linters/commit/84f87a0d843318a5d43e24ab333ca6f5ceb02cd0))
- **deps:** update dependency @markuplint/pug-parser to v4.6.18 ([7ca74a6](https://github.com/d-zero-dev/linters/commit/7ca74a66f8d2e6af1891e6fb383772aea9f93f12))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.6 ([0fe7f5e](https://github.com/d-zero-dev/linters/commit/0fe7f5ec61f9de384d7aeefac21d96a4a0945fe6))
- **deps:** update dependency markuplint to v4.11.8 ([3d9430c](https://github.com/d-zero-dev/linters/commit/3d9430c88c5c2be2e11ae0ac9044a55f8c135dbf))
- **deps:** update dependency textlint to v14.5.0 ([eb99dea](https://github.com/d-zero-dev/linters/commit/eb99dea303ed4c9d1b8caf182090522ab8879723))
- **deps:** update dependency typescript-eslint to v8.26.0 ([7550dcf](https://github.com/d-zero-dev/linters/commit/7550dcf46f079fe976eefd4332845622fc73e0f6))
- **deps:** update dependency typescript-eslint to v8.26.1 ([6e1ae6d](https://github.com/d-zero-dev/linters/commit/6e1ae6d4fb8a8f2c8eb0ef01ca426a2f7a2c0960))
- **deps:** update eslint monorepo to v9.22.0 ([0f865fa](https://github.com/d-zero-dev/linters/commit/0f865fa59c23e199a239467f3e072d72716d8387))

### Features

- add .mdc files association with markdown ([bcfa7b5](https://github.com/d-zero-dev/linters/commit/bcfa7b5fe8726dfa0c40faa53eca501618800f54))
- add .mdc files support for prettier and textlint ([00761bc](https://github.com/d-zero-dev/linters/commit/00761bc3cb64d2d82f2760658eb43afe4e5313a9))

# [5.0.0-alpha.60](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.59...v5.0.0-alpha.60) (2025-03-03)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.17 ([a0814ea](https://github.com/d-zero-dev/linters/commit/a0814ea01e9c86b046030ca1c222f167cd5b06d3))
- **deps:** update dependency cspell to v8.17.5 ([30098bb](https://github.com/d-zero-dev/linters/commit/30098bbb20b1509c74a1616603da0005bab89f48))
- **deps:** update dependency markuplint to v4.11.7 ([33887ec](https://github.com/d-zero-dev/linters/commit/33887ec58a446bfcab64707dbc887f51b89e40be))
- **deps:** update dependency prettier to v3.5.3 ([7061c73](https://github.com/d-zero-dev/linters/commit/7061c73f0e9aa1bec19f3a2f7745269c95039b1d))
- **deps:** update dependency stylelint to v16.15.0 ([b4b0676](https://github.com/d-zero-dev/linters/commit/b4b067666258746813f8c2afdf59db2c26631f9f))
- **deps:** update dependency stylelint-scss to v6.11.1 ([492e305](https://github.com/d-zero-dev/linters/commit/492e3057c9c5ca9464131a2d106dc8b31551165e))
- **deps:** update dependency textlint-rule-preset-jtf-style to v3.0.2 ([ed447c0](https://github.com/d-zero-dev/linters/commit/ed447c02cb86970354f0331a1e8ae3a09e9a15d0))
- **deps:** update dependency typescript-eslint to v8.25.0 ([5219350](https://github.com/d-zero-dev/linters/commit/5219350edd90aa92c2f5ccc75c6b7c03c5fb1825))
- **deps:** update eslint monorepo to v9.21.0 ([2b0aaa9](https://github.com/d-zero-dev/linters/commit/2b0aaa967d0f0232ab2491caae6dd235666d7407))

# [5.0.0-alpha.59](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.58...v5.0.0-alpha.59) (2025-02-21)

### Bug Fixes

- **deps:** update dependency cspell to v8.17.4 ([d2f3619](https://github.com/d-zero-dev/linters/commit/d2f3619c95394aeaacd362e51b2d647fac47dfb4))
- **deps:** update dependency eslint-plugin-unicorn to v57 ([20873a3](https://github.com/d-zero-dev/linters/commit/20873a3a3d8a3431203caba25bce146cb75c5c48))
- **deps:** update dependency globals to v15.15.0 ([0bf948c](https://github.com/d-zero-dev/linters/commit/0bf948c3d7c0b267909bce1a5629d2786a2cac3a))
- **deps:** update dependency globals to v16 ([3eebc34](https://github.com/d-zero-dev/linters/commit/3eebc343493ac52562c5da11ac1ab0d1e1fe010c))
- **deps:** update dependency prettier to v3.5.1 ([e327fc8](https://github.com/d-zero-dev/linters/commit/e327fc8d0e8566df84153afc300c75ec00b92e55))
- **deps:** update dependency typescript-eslint to v8.24.1 ([095221e](https://github.com/d-zero-dev/linters/commit/095221e30e54091cdbc74dc844ca098cc4db2998))

# [5.0.0-alpha.58](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.57...v5.0.0-alpha.58) (2025-02-12)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.16 ([64942b4](https://github.com/d-zero-dev/linters/commit/64942b438f411cb9791a27b6db60b32030514cbf))
- **deps:** update dependency eslint to v9.20.1 ([abb7858](https://github.com/d-zero-dev/linters/commit/abb78580e74680d27c6ad224b9c7ec3f82abea17))
- **deps:** update dependency markuplint to v4.11.6 ([7be77f6](https://github.com/d-zero-dev/linters/commit/7be77f647b31cf72be1c2727f707c5ac17a7b078))
- **deps:** update dependency typescript-eslint to v8.24.0 ([171dd1c](https://github.com/d-zero-dev/linters/commit/171dd1c290cda534d898e9f045f570de7f697f37))

# [5.0.0-alpha.57](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.56...v5.0.0-alpha.57) (2025-02-10)

### Bug Fixes

- **deps:** update dependency @prettier/plugin-pug to v3.2.1 ([0567714](https://github.com/d-zero-dev/linters/commit/0567714748bf8da821589e5c06f6ac0846a291bb))
- **deps:** update dependency postcss-selector-parser to v7.1.0 ([eb96488](https://github.com/d-zero-dev/linters/commit/eb964884749026de005e6058ade4c0b19413053a))
- **deps:** update dependency prettier to v3.5.0 ([db15b08](https://github.com/d-zero-dev/linters/commit/db15b0802f6fd560841851e27c1e234ae8f17aa8))
- **deps:** update eslint monorepo to v9.20.0 ([cf802cc](https://github.com/d-zero-dev/linters/commit/cf802cc0d4078d682ecbb375a4313d4a458bdf38))

# [5.0.0-alpha.56](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.55...v5.0.0-alpha.56) (2025-02-05)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.7.1 ([1b3dec5](https://github.com/d-zero-dev/linters/commit/1b3dec53c2af88cf1813e861febc69e79347fa05))
- **deps:** update dependency cspell to v8.17.3 ([2b718b9](https://github.com/d-zero-dev/linters/commit/2b718b95caab21297c58bae471b54d5e2547ae11))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.2 ([67b8657](https://github.com/d-zero-dev/linters/commit/67b865778e20dcf9c9f615512b9008ca557f6cba))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.3 ([6facb33](https://github.com/d-zero-dev/linters/commit/6facb3378add26d3e2257c4bffeda981e7c55999))
- **deps:** update dependency lint-staged to v15.4.1 ([a39efc8](https://github.com/d-zero-dev/linters/commit/a39efc8fec8ea6274c189ba48728d9b8aaf8d8d4))
- **deps:** update dependency lint-staged to v15.4.3 ([6e8c3ee](https://github.com/d-zero-dev/linters/commit/6e8c3ee7bc444cc136c132a7a7290cf1b98de92f))
- **deps:** update dependency markuplint to v4.11.5 ([711b6d0](https://github.com/d-zero-dev/linters/commit/711b6d0329d30fb27981af833b62a63a4c4f7aa1))
- **deps:** update dependency postcss-selector-parser to v7 ([274b8f9](https://github.com/d-zero-dev/linters/commit/274b8f931468f7469fb61a0ded498ae011d48b83))
- **deps:** update dependency stylelint to v16.13.0 ([584ab98](https://github.com/d-zero-dev/linters/commit/584ab98843e4cfe19f4d0602de9b3c3a517af882))
- **deps:** update dependency stylelint to v16.13.2 ([eff0f9d](https://github.com/d-zero-dev/linters/commit/eff0f9d5c3fb970ef16f75749e68abc0e63a1155))
- **deps:** update dependency stylelint-config-recess-order to v6 ([393b2f3](https://github.com/d-zero-dev/linters/commit/393b2f314e221237609d21944b13da25fcad8f32))
- **deps:** update dependency stylelint-scss to v6.10.1 ([20302ec](https://github.com/d-zero-dev/linters/commit/20302ec2dec08faee99c6f469cee9dc31dbbb24e))
- **deps:** update dependency stylelint-scss to v6.11.0 ([80bc2e2](https://github.com/d-zero-dev/linters/commit/80bc2e2361bb2668cc04a359d0daa95d40704edb))
- **deps:** update dependency typescript-eslint to v8.19.1 ([a6cef12](https://github.com/d-zero-dev/linters/commit/a6cef12a7746ee01c51ab5d70fccf91d8e6e04d8))
- **deps:** update dependency typescript-eslint to v8.21.0 ([9b763b5](https://github.com/d-zero-dev/linters/commit/9b763b50bdbd5370e4d1c61bc99bcd4dd12079f2))
- **deps:** update dependency typescript-eslint to v8.23.0 ([3319e50](https://github.com/d-zero-dev/linters/commit/3319e5019777f87247a281060f0e209c86482b35))
- **deps:** update eslint monorepo to v9.18.0 ([ea8b320](https://github.com/d-zero-dev/linters/commit/ea8b320f28337cc0993888fd28ebf654f91321a4))
- **deps:** update eslint monorepo to v9.19.0 ([112eeaa](https://github.com/d-zero-dev/linters/commit/112eeaa1923d0641fafcaea00013ec55c8c65af3))

### Features

- **csstree-scss-syntax:** change to no expose `CSSTree` original class ([205fa7f](https://github.com/d-zero-dev/linters/commit/205fa7f154385c3748ff952ecf908ddf96d1a2a5))
- **stylelint:** font-sizeプロパティが許容するcalc値でSASS変数をカスタムプロパティに変更 ([ab1b588](https://github.com/d-zero-dev/linters/commit/ab1b58828d8c20593e2b2df8d53e802a800d7335))

### BREAKING CHANGES

- **stylelint:** font-sizeプロパティのcalc値のSASS変数不許可
- **csstree-scss-syntax:** No expose `CSSTree` class

# [5.0.0-alpha.55](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.54...v5.0.0-alpha.55) (2025-01-06)

### Bug Fixes

- **deps:** update dependency cspell to v8.17.1 ([0c6d261](https://github.com/d-zero-dev/linters/commit/0c6d26131a98c22f3b4d7a34658ce8d000e515bf))
- **deps:** update dependency cz-customizable to v7.4.0 ([b3236b0](https://github.com/d-zero-dev/linters/commit/b3236b09b9d4c311f3beb6aaaa20e1d55987c5fd))
- **deps:** update dependency globals to v15.14.0 ([f062386](https://github.com/d-zero-dev/linters/commit/f062386a1ad0c8a4d0da4087e733b155dce27f70))
- **deps:** update dependency lint-staged to v15.3.0 ([67b7f4f](https://github.com/d-zero-dev/linters/commit/67b7f4fc8e0dbffe78615e827083230be2949bfc))
- **deps:** update dependency textlint to v14.4.2 ([a975b3c](https://github.com/d-zero-dev/linters/commit/a975b3c40f989a1cebffea3f8722933dc2bff260))
- **deps:** update dependency textlint-rule-preset-japanese to v10.0.4 ([59fb506](https://github.com/d-zero-dev/linters/commit/59fb506c880a5c1e85f974ceb9c5f35b16765806))
- **deps:** update dependency typescript-eslint to v8.18.2 ([691168b](https://github.com/d-zero-dev/linters/commit/691168bb04d7731e8a8fda3e8e4dec545a92119c))
- **deps:** update dependency typescript-eslint to v8.19.0 ([e74e052](https://github.com/d-zero-dev/linters/commit/e74e052be1de189ea567b6d3a98e8f0952a05d4d))

# [5.0.0-alpha.54](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.53...v5.0.0-alpha.54) (2024-12-16)

### Bug Fixes

- **deps:** update dependency @commitlint/cli to v19.6.1 ([d1473cc](https://github.com/d-zero-dev/linters/commit/d1473cca2b855a342aa97ee16dfdf9304b15d6ad))
- **deps:** update dependency cspell to v8.17.0 ([7d04df6](https://github.com/d-zero-dev/linters/commit/7d04df6107e8d039e119b317059493d0d77bfc7e))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.1 ([5d6e58a](https://github.com/d-zero-dev/linters/commit/5d6e58a3af7ad3a7722cf7297c5ae41c48cc4fb2))
- **deps:** update dependency lint-staged to v15.2.11 ([c4dab0c](https://github.com/d-zero-dev/linters/commit/c4dab0c19ce59347aefc723353745536f9ffd352))
- **deps:** update dependency stylelint to v16.12.0 ([61d3276](https://github.com/d-zero-dev/linters/commit/61d3276d2a0a475272f1650bc3634f9490310196))
- **deps:** update dependency textlint-rule-preset-jtf-style to v3.0.1 ([9c3ea57](https://github.com/d-zero-dev/linters/commit/9c3ea579051ef6ae176b5b5de40711996593ff6d))
- **deps:** update dependency typescript-eslint to v8.18.0 ([2fe36f6](https://github.com/d-zero-dev/linters/commit/2fe36f6846d356d7b47986d6311a78ef9e6f2562))
- **deps:** update eslint monorepo to v9.17.0 ([0006106](https://github.com/d-zero-dev/linters/commit/00061069c73a0c80a0102e347dd404af9b1437df))

# [5.0.0-alpha.53](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.52...v5.0.0-alpha.53) (2024-12-09)

### Bug Fixes

- **deps:** update dependency css-tree to v3.1.0 ([0e5ba09](https://github.com/d-zero-dev/linters/commit/0e5ba09e24f9c786ad378b450edd0998b2e13e7d))
- **deps:** update dependency globals to v15 ([c0e622d](https://github.com/d-zero-dev/linters/commit/c0e622db51d3e1ae094c5946891eddf70e097bcc))

### Features

- **eslint:** support for flat config ([00be9bb](https://github.com/d-zero-dev/linters/commit/00be9bb4253a7f1b1acefcc1fb2b69b7b27b4be3))

### BREAKING CHANGES

- **eslint:** dropped partial importing

# [5.0.0-alpha.52](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.51...v5.0.0-alpha.52) (2024-12-05)

### Bug Fixes

- **deps:** update dependency cz-customizable to v7.3.0 ([42fe55a](https://github.com/d-zero-dev/linters/commit/42fe55ad02df857a4636af2a6b45ebda7b8e67da))
- **deps:** update dependency eslint-plugin-jsdoc to v50.6.0 ([9adc86d](https://github.com/d-zero-dev/linters/commit/9adc86df60c6cc71bca39eed8a1be28c38f16c6c))
- **deps:** update dependency postcss-selector-parser to v7 ([dec4e7d](https://github.com/d-zero-dev/linters/commit/dec4e7dc8f06d79a2ec1c2b6ca85858cd1a22f15))
- **deps:** update dependency stylelint to v16.11.0 ([f0bd429](https://github.com/d-zero-dev/linters/commit/f0bd42911084d0b6555694a3cad8c579f7335ca1))
- **deps:** update dependency textlint to v14.4.0 ([0a8d174](https://github.com/d-zero-dev/linters/commit/0a8d17400f4c78cdbec58f303197a143e0294c97))
- **deps:** update dependency textlint-rule-preset-jtf-style to v3 ([f179eda](https://github.com/d-zero-dev/linters/commit/f179eda78ca0fc0985abb48298d41aa966c5f07f))

# [5.0.0-alpha.51](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.50...v5.0.0-alpha.51) (2024-12-04)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.6.0 ([fff5277](https://github.com/d-zero-dev/linters/commit/fff5277b1761b6dadef596c70a1c63475b5f0680))
- **deps:** update dependency @markuplint/pug-parser to v4.6.13 ([92ef873](https://github.com/d-zero-dev/linters/commit/92ef87339b1cb3ec6ba18e6bbc1a3da6e3ee077f))
- **deps:** update dependency @markuplint/pug-parser to v4.6.14 ([7bb1b76](https://github.com/d-zero-dev/linters/commit/7bb1b76ccc6be1a5e13a3b194fc214d5bee33cc2))
- **deps:** update dependency cspell to v8.15.7 ([dc3f99f](https://github.com/d-zero-dev/linters/commit/dc3f99f1544eac274ab1d47ea668257c5277aba0))
- **deps:** update dependency cspell to v8.16.0 ([c39ad79](https://github.com/d-zero-dev/linters/commit/c39ad79aa94b14a2107e23b3954dad2bd0ca369b))
- **deps:** update dependency cspell to v8.16.1 ([d72b88f](https://github.com/d-zero-dev/linters/commit/d72b88f4d410cd73216fbf749f3c74b968353aa6))
- **deps:** update dependency css-tree to v3.0.1 ([f026374](https://github.com/d-zero-dev/linters/commit/f0263745e8b7dd2840eb5ee05df35a844fca94b6))
- **deps:** update dependency css-tree to v3.0.1 ([8e472d3](https://github.com/d-zero-dev/linters/commit/8e472d3bb6776146b0ca1812cd66318f4217187c))
- **deps:** update dependency eslint-plugin-jsdoc to v50.5.0 ([a0e6547](https://github.com/d-zero-dev/linters/commit/a0e6547d0dc320ac82c86e55a8fa7f3af231c755))
- **deps:** update dependency eslint-plugin-regexp to v2.7.0 ([e46a858](https://github.com/d-zero-dev/linters/commit/e46a858ebe96570d9ec4ea0cdd707163697309ae))
- **deps:** update dependency eslint-plugin-unicorn to v56.0.1 ([8df6f31](https://github.com/d-zero-dev/linters/commit/8df6f318b4d6ddb20c69e654aad9f6179982c8ad))
- **deps:** update dependency markuplint to v4.11.3 ([81d2a04](https://github.com/d-zero-dev/linters/commit/81d2a047fbc9ccf4803d47fc895ef4ffb083cd9d))
- **deps:** update dependency markuplint to v4.11.4 ([8019ac7](https://github.com/d-zero-dev/linters/commit/8019ac74f89802224e00c2f94241729f5f849842))
- **deps:** update dependency postcss-selector-parser to v7 ([46054f2](https://github.com/d-zero-dev/linters/commit/46054f26ba4cf0b1fcab9d9809bcd7265a2f9cfe))
- **deps:** update dependency postcss-selector-parser to v7 ([8ce60d7](https://github.com/d-zero-dev/linters/commit/8ce60d76feb91ec6d3a787fe44a3d07a4337221b))
- **deps:** update dependency postcss-selector-parser to v7 ([9043723](https://github.com/d-zero-dev/linters/commit/90437231889c0184b12f5ea16cf2d10e84cceb5a))
- **deps:** update dependency postcss-selector-parser to v7 ([31c6d67](https://github.com/d-zero-dev/linters/commit/31c6d67ed61218d6cdd699706bb79e0d95f1a73c))
- **deps:** update dependency postcss-selector-parser to v7 ([12da52f](https://github.com/d-zero-dev/linters/commit/12da52f4110c98a92c31b72fb10541d1e3f1bae6))
- **deps:** update dependency prettier to v3.4.2 ([bc6de75](https://github.com/d-zero-dev/linters/commit/bc6de755c61e6adc243a3ffc1b80163c41031a38))
- **deps:** update dependency stylelint-scss to v6.10.0 ([1c66527](https://github.com/d-zero-dev/linters/commit/1c665273d7c4f9396f9f83a4a66ccc6ffc478205))
- **deps:** update dependency stylelint-scss to v6.9.0 ([1cceb7c](https://github.com/d-zero-dev/linters/commit/1cceb7c968a165c5fb11374768b894c73b0dd6c4))
- **deps:** update typescript-eslint monorepo to v8.13.0 ([d3ef0b9](https://github.com/d-zero-dev/linters/commit/d3ef0b95ffae0883e8423b3a49d21f10812746ef))
- **deps:** update typescript-eslint monorepo to v8.14.0 ([44167e1](https://github.com/d-zero-dev/linters/commit/44167e140800ae2878701e7284640998bf6b4dbd))
- **deps:** update typescript-eslint monorepo to v8.17.0 ([bf42f69](https://github.com/d-zero-dev/linters/commit/bf42f6904b51a6f0b8497b91be67211b2888eb47))
- **stylelint:** allow to use `rem` unit for `calc` ([aa88075](https://github.com/d-zero-dev/linters/commit/aa880759304e80ccb386e3571fc4fed7aa016908))

### Features

- **eslint:** add to disallow `DOMContentLoaded` event ([09484fb](https://github.com/d-zero-dev/linters/commit/09484fbd2825c977f56a13edc305aa08bda62cf6))
- **eslint:** disable `unicorn/prefer-top-level-await` on frontend ([3f25481](https://github.com/d-zero-dev/linters/commit/3f25481aac9effa3ac1b8774efe096939eeebdf2))
- **eslint:** expose `@d-zero/eslint-config/node` ([c7c1fce](https://github.com/d-zero-dev/linters/commit/c7c1fcee53a489e8847eca83bc27af9baaaf7ec6))
- **markuplint:** add `extendsConfig` function ([e10df26](https://github.com/d-zero-dev/linters/commit/e10df266ffdb87e1d0424a7db8be72e29bf7ebac))
- **markuplint:** add `nameWith` function ([20cdbd3](https://github.com/d-zero-dev/linters/commit/20cdbd3bc958b273d310956e5f195a45f7dcd4ae))

# [5.0.0-alpha.50](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.49...v5.0.0-alpha.50) (2024-10-31)

### Bug Fixes

- **prettier:** fix to enable prettier for HTML files ([a584d47](https://github.com/d-zero-dev/linters/commit/a584d47dd3898f7db82133d8e928e24979c762b1))

# [5.0.0-alpha.49](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.48...v5.0.0-alpha.49) (2024-10-31)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.12 ([01d86b9](https://github.com/d-zero-dev/linters/commit/01d86b937edf6df87a3dc01703c0acd7d3cc6384))
- **deps:** update dependency cspell to v8.15.5 ([301f059](https://github.com/d-zero-dev/linters/commit/301f059c11ff78bc0d76713bca5ce57f8b117c34))
- **deps:** update dependency markuplint to v4.11.2 ([ac22019](https://github.com/d-zero-dev/linters/commit/ac2201915c4cb0eb50f25efd6e131191ddab89fc))
- **deps:** update dependency postcss-selector-parser to v7 ([6192c6c](https://github.com/d-zero-dev/linters/commit/6192c6c4c2f49e79245900dfe55785d677f04cdb))
- **deps:** update typescript-eslint monorepo to v8.12.2 ([eef8038](https://github.com/d-zero-dev/linters/commit/eef8038a481e8fdc0d7cf204aaced0011a92aede))

### Features

- **cspell:** add word `webp` ([3ecf975](https://github.com/d-zero-dev/linters/commit/3ecf9755d2a622d8fc5039fdf01356b6b3d003b4))

# [5.0.0-alpha.48](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.47...v5.0.0-alpha.48) (2024-10-29)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.11 ([6f2efc3](https://github.com/d-zero-dev/linters/commit/6f2efc3ffe703238ac94839b9ceffcad83b259fa))
- **deps:** update dependency markuplint to v4.11.1 ([9e90439](https://github.com/d-zero-dev/linters/commit/9e904399ed319151e933b4f23ed0ef405e640f0f))
- **deps:** update dependency postcss-selector-parser to v7 ([5327cbb](https://github.com/d-zero-dev/linters/commit/5327cbb226683ddf61c454f9814717cb3c45a265))
- **deps:** update dependency postcss-selector-parser to v7 ([edbcf37](https://github.com/d-zero-dev/linters/commit/edbcf37ec11da4ff3dd1e4d6ff196d951e40fafa))
- **deps:** update dependency textlint to v14.3.0 ([51a6f2f](https://github.com/d-zero-dev/linters/commit/51a6f2f60503850e42bdd633e43c489075dd03ef))
- **deps:** update typescript-eslint monorepo to v8.12.1 ([7ca92c8](https://github.com/d-zero-dev/linters/commit/7ca92c8525c703357c82542d8b166ed400633f14))

### Features

- **markuplint:** a要素href省略原則禁止を追加 ([406f026](https://github.com/d-zero-dev/linters/commit/406f02686a3fb33e9ebc0184ea40569e9a96aaf0))
- **markuplint:** a要素javascriptスキームの原則禁止を追加 ([398d395](https://github.com/d-zero-dev/linters/commit/398d395895a0f990d72204089dbc05c5308b1123))
- **markuplint:** br要素原則禁止を追加 ([3771bbc](https://github.com/d-zero-dev/linters/commit/3771bbce0c5e40a5a9e434f4ef35b409218e6da6))
- **markuplint:** img要素alt省略原則禁止を追加 ([d3c2ab0](https://github.com/d-zero-dev/linters/commit/d3c2ab0b77f69ca4ccae9491ed7518e30beacb1a))
- **pug-lint:** enable `disallowHtmlText` ([8396085](https://github.com/d-zero-dev/linters/commit/8396085f909781dbfc9b749a50e54dc8d6f1abc7))

# [5.0.0-alpha.47](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.46...v5.0.0-alpha.47) (2024-10-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.10 ([f66ee10](https://github.com/d-zero-dev/linters/commit/f66ee103e002f6c0cad89aae83ef25c96d998b25))
- **deps:** update dependency cspell to v8.15.4 ([6e7eb77](https://github.com/d-zero-dev/linters/commit/6e7eb770e15b3570f2e158ac8bee7430f43bbcb6))
- **deps:** update dependency eslint-plugin-jsdoc to v50.4.3 ([9a8e226](https://github.com/d-zero-dev/linters/commit/9a8e22614f4172fdd649a31819606b53b77ab909))
- **deps:** update dependency eslint-plugin-sort-class-members to v1.21.0 ([10c8bc0](https://github.com/d-zero-dev/linters/commit/10c8bc0f6060b6618cef46850df969b7cb409e94))
- **deps:** update dependency markuplint to v4.11.0 ([ded93d0](https://github.com/d-zero-dev/linters/commit/ded93d0bd08e628981fd75c222d905751ac77840))
- **deps:** update dependency stylelint-scss to v6.8.1 ([8340dab](https://github.com/d-zero-dev/linters/commit/8340dabcb378eae64a55fcd11dc4ed3c3e16f4e7))
- **deps:** update typescript-eslint monorepo to v8.11.0 ([e08565f](https://github.com/d-zero-dev/linters/commit/e08565f57c372b6fd845221ac9710e850087250f))

# [5.0.0-alpha.46](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.45...v5.0.0-alpha.46) (2024-10-15)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.9 ([21ee66a](https://github.com/d-zero-dev/linters/commit/21ee66a97e97b2bde526dbf0be02acbccd477875))
- **deps:** update dependency @prettier/plugin-pug to v3.2.0 ([bea0623](https://github.com/d-zero-dev/linters/commit/bea062306de81698e2df2f747c2687885293f24b))
- **deps:** update dependency cspell to v8.15.2 ([ccb8ea9](https://github.com/d-zero-dev/linters/commit/ccb8ea9cf402db04e5796f93752f0afde311b34b))
- **deps:** update dependency eslint-plugin-jsdoc to v50.4.1 ([6b4d713](https://github.com/d-zero-dev/linters/commit/6b4d713b80b26703a04bb18f5761fafb0eda4f88))
- **deps:** update dependency markuplint to v4.10.0 ([106bc82](https://github.com/d-zero-dev/linters/commit/106bc8215c4c59d257328af90aa6a8117ac4e6c8))
- **deps:** update dependency markuplint to v4.10.1 ([6d886b0](https://github.com/d-zero-dev/linters/commit/6d886b06f4ed9fe34d09d3b6e67cbc64b47b0fe3))
- **deps:** update dependency stylelint to v16.10.0 ([253c945](https://github.com/d-zero-dev/linters/commit/253c945faff1d316a76d75305c5af9d7f56aa34e))
- **deps:** update typescript-eslint monorepo to v8.9.0 ([4e1321d](https://github.com/d-zero-dev/linters/commit/4e1321d970577899da4c53c963a93fc8b3e2b19f))
- **markuplint:** disable `required-attr` to `script[src^='https://']` ([7c87d32](https://github.com/d-zero-dev/linters/commit/7c87d32f1f5a6b89565f79cb08f51ed03998ba0a))
- **stylelint:** fix `no-invalid-position-at-import-rule` to allow `[@use](https://github.com/use)` in scss ([3aece71](https://github.com/d-zero-dev/linters/commit/3aece711d97fbb79f835325596e2319fcb8872af))

### Features

- **cspell:** add `.git` directory to ignore paths explicitly ([0d14b1b](https://github.com/d-zero-dev/linters/commit/0d14b1b8baa72d8e38788c41dcd3bdfbdaa109c9))
- **eslint:** disable `unicorn/prefer-global-this` ([3f16169](https://github.com/d-zero-dev/linters/commit/3f161695422c93db89cbfce31ec338932d7c32b6))
- **markuplint:** html accepts the prefix attribute ([1fd7118](https://github.com/d-zero-dev/linters/commit/1fd7118680a960a8d81224c911d334cd64478566))
- **prettier:** set `printWidth` for HTML ([e8b1000](https://github.com/d-zero-dev/linters/commit/e8b10004a2f85387c858db419b3731fc385a1a56))
- **stylelint:** drop `function-no-unknown` rule on scss ([e7a417c](https://github.com/d-zero-dev/linters/commit/e7a417cdd964d7db8f4284d4ce0b1e82b64bdc53))

### BREAKING CHANGES

- **stylelint:** remove `function-no-unknown` rule

# [5.0.0-alpha.45](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.44...v5.0.0-alpha.45) (2024-10-09)

### Bug Fixes

- **stylelint:** length/percentageの不許可パターンを最長マッチに修正 ([ebb5217](https://github.com/d-zero-dev/linters/commit/ebb5217bdb449003a33f0ff777ff7c242f6f714b))

### Features

- **stylelint:** プロパティ`font-size`の値に任意のプレフィック・サフィックスを許可 ([2d462c6](https://github.com/d-zero-dev/linters/commit/2d462c665fddf88595b73d6edb24eb9078f603ab))

# [5.0.0-alpha.44](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.43...v5.0.0-alpha.44) (2024-10-08)

### Bug Fixes

- **deps:** update dependency eslint-plugin-import to v2.31.0 ([d4dfbaa](https://github.com/d-zero-dev/linters/commit/d4dfbaa5815ee9052dd107d02b07e810c2040bb6))
- **deps:** update dependency eslint-plugin-jsdoc to v50.3.1 ([b3a9785](https://github.com/d-zero-dev/linters/commit/b3a978538a357c8d15dbe1b4b1688acc3cee678b))
- **deps:** update dependency eslint-plugin-unicorn to v56 ([6a9fbb7](https://github.com/d-zero-dev/linters/commit/6a9fbb706a130db642c82a1ba92fe3ba50194597))
- **deps:** update dependency textlint to v14.2.1 ([18a0da7](https://github.com/d-zero-dev/linters/commit/18a0da7282ca7535a0f56efb58682a8119a43d45))
- **deps:** update typescript-eslint monorepo to v8.8.0 ([cfa0588](https://github.com/d-zero-dev/linters/commit/cfa05888d3908e7392256a65aeddabdff1bb937e))
- **deps:** update typescript-eslint monorepo to v8.8.1 ([c14c8ec](https://github.com/d-zero-dev/linters/commit/c14c8ecac876a76738e86b437315f7244fa5c61f))

### Features

- **stylelint:** drop `declaration-property-value-no-unknown` ([a392b38](https://github.com/d-zero-dev/linters/commit/a392b38adae3fa3cbab9a2e1b5ae82efd54c8ddf))

### BREAKING CHANGES

- **stylelint:** disable `declaration-property-value-no-unknown` rule

# [5.0.0-alpha.43](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.42...v5.0.0-alpha.43) (2024-09-30)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.5.0 ([46ea1e4](https://github.com/d-zero-dev/linters/commit/46ea1e4691e29e918380b252f14feb47d3f0e3b8))
- **deps:** update dependency @markuplint/pug-parser to v4.6.7 ([f7c2062](https://github.com/d-zero-dev/linters/commit/f7c20622df17dae14569f2f814cb40fbe5fb1d17))
- **deps:** update dependency @prettier/plugin-pug to v3.1.0 ([341bb2a](https://github.com/d-zero-dev/linters/commit/341bb2a37c2bdcda413697d7a695867916769fb1))
- **deps:** update dependency commitizen to v4.3.1 ([9276b31](https://github.com/d-zero-dev/linters/commit/9276b31655a0664d5bdb1d95b7e8799eeb20b3b2))
- **deps:** update dependency css-tree to v3 ([d8c450f](https://github.com/d-zero-dev/linters/commit/d8c450fc4443796ae6bbc587f34ef21f4588a9db))
- **deps:** update dependency eslint to v8.57.1 ([4842984](https://github.com/d-zero-dev/linters/commit/48429843cc327c8079fa5878f3b56de9d9b1f409))
- **deps:** update dependency eslint-plugin-import to v2.30.0 ([246a31b](https://github.com/d-zero-dev/linters/commit/246a31bb97b4ff29fe4d3e3e5f889797d3e5f641))
- **deps:** update dependency eslint-plugin-jsdoc to v50.2.5 ([f51a967](https://github.com/d-zero-dev/linters/commit/f51a9679c46486ab2b4ca049207e968472aee9e0))
- **deps:** update dependency eslint-plugin-jsdoc to v50.3.0 ([b9b74ea](https://github.com/d-zero-dev/linters/commit/b9b74ea356cc3ca35c1ffae651cd170a1f708d9b))
- **deps:** update typescript-eslint monorepo to v8.7.0 ([b3fff02](https://github.com/d-zero-dev/linters/commit/b3fff026acf7d16a2f621f15abd01498f6bcc80d))

# [5.0.0-alpha.42](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.41...v5.0.0-alpha.42) (2024-09-02)

### Bug Fixes

- **deps:** update commitlint monorepo to v19.4.1 ([bbd2e8d](https://github.com/d-zero-dev/linters/commit/bbd2e8d778e8ba7e6a77c5c9a6b21da0cb7223af))
- **deps:** update dependency @markuplint/pug-parser to v4.6.6 ([347678a](https://github.com/d-zero-dev/linters/commit/347678a9393d6df10114c8ca6236d1e8ede5d42a))
- **deps:** update dependency cspell to v8.13.1 ([9d5bf39](https://github.com/d-zero-dev/linters/commit/9d5bf396faa8f9327db2302f9cc095d5a182775e))
- **deps:** update dependency cspell to v8.14.2 ([a3d0773](https://github.com/d-zero-dev/linters/commit/a3d0773fe4f5e7ca666987a3c39bc9f798d2b2fa))
- **deps:** update dependency eslint-plugin-jsdoc to v48.11.0 ([4883945](https://github.com/d-zero-dev/linters/commit/4883945f98da4fac0eb0677835d17a61d2a5ad08))
- **deps:** update dependency eslint-plugin-jsdoc to v50 ([c2db29e](https://github.com/d-zero-dev/linters/commit/c2db29eb191449241b2fa8639822881032b2bbaf))
- **deps:** update dependency lint-staged to v15.2.10 ([aaf7c53](https://github.com/d-zero-dev/linters/commit/aaf7c5326cb941d8a4e9e3b7e5183f836bcb4aab))
- **deps:** update dependency lint-staged to v15.2.8 ([70288c6](https://github.com/d-zero-dev/linters/commit/70288c625bb801f25e2297a983c2f7a261c0dd61))
- **deps:** update dependency micromatch to v4.0.8 [security] ([865c65e](https://github.com/d-zero-dev/linters/commit/865c65e2bbdddfd0690067167b4df3298fa505ee))
- **deps:** update dependency stylelint to v16.9.0 ([be51e59](https://github.com/d-zero-dev/linters/commit/be51e596bf344394a81c25340ecaadd03bc01913))
- **deps:** update dependency stylelint-config-recess-order to v5.1.0 ([52fae2a](https://github.com/d-zero-dev/linters/commit/52fae2a24897253371e39980cbf626258eec2fda))
- **deps:** update dependency stylelint-scss to v6.5.0 ([ef1a4f9](https://github.com/d-zero-dev/linters/commit/ef1a4f9537e0bb032a387d410cd3cd0ced504dd4))
- **deps:** update dependency textlint to v14.2.0 ([8819f49](https://github.com/d-zero-dev/linters/commit/8819f49bac13d7accd86e264097cb7a9930360d6))
- **deps:** update dependency textlint-plugin-html to v1.0.1 ([46eb54b](https://github.com/d-zero-dev/linters/commit/46eb54b70a33a74cb64c622c948e852516d35abc))
- **deps:** update typescript-eslint monorepo to v8 ([baa9e90](https://github.com/d-zero-dev/linters/commit/baa9e90c22e9057ba43a517f1118511146bbae59))

### Features

- **eslint:** disable `unicorn/prefer-string-raw` ([b25125f](https://github.com/d-zero-dev/linters/commit/b25125fbed2e443d907012589ba42d03f22c0766))
- **stylelint:** enable `declaration-property-value-no-unknown` ([250ed18](https://github.com/d-zero-dev/linters/commit/250ed181f95dcbd4556ad797bad72a54d1ef3699))

# [5.0.0-alpha.41](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.40...v5.0.0-alpha.41) (2024-07-31)

### Bug Fixes

- **deps:** update dependency cz-customizable to v7.2.1 ([1e91c96](https://github.com/d-zero-dev/linters/commit/1e91c968dd919aeaa587c89d4f25552de5fb07e6))
- **deps:** update dependency eslint-plugin-jsdoc to v48.10.1 ([830678a](https://github.com/d-zero-dev/linters/commit/830678af68d2ca2a64f66714d822e54d3fc69b7b))
- **deps:** update dependency eslint-plugin-jsdoc to v48.9.2 ([56d3efb](https://github.com/d-zero-dev/linters/commit/56d3efb291ac790c7e34f8534c7e8ae5fc789ac3))
- **deps:** update dependency stylelint to v16.8.0 ([8827315](https://github.com/d-zero-dev/linters/commit/8827315eded99568de6f6a1ad7c90ab85918c5a7))
- **deps:** update typescript-eslint monorepo to v7.18.0 ([39a509c](https://github.com/d-zero-dev/linters/commit/39a509c5ccad510d8cd8282bc9b82e79da2e1bee))

### Features

- **lint-staged:** export type declaration files ([349a811](https://github.com/d-zero-dev/linters/commit/349a811ee74f143f669b6e95499463b5a0a5e8c8))
- **lint-staged:** 特定のファイルに対しての特定のリンターの実行を除外するオプションを追加 ([fea733b](https://github.com/d-zero-dev/linters/commit/fea733b452740c6fa68f3b5ad73b9ef0cf1aa6ec))

# [5.0.0-alpha.40](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.39...v5.0.0-alpha.40) (2024-07-17)

### Bug Fixes

- **deps:** update dependency cspell to v8.10.1 ([fd07d4f](https://github.com/d-zero-dev/linters/commit/fd07d4f52525fb10aba8e651b84d73dd6bc91cd3))
- **deps:** update dependency cspell to v8.10.4 ([f3cc781](https://github.com/d-zero-dev/linters/commit/f3cc781d2cf29902c573df2a3c68eb09fade7021))
- **deps:** update dependency cspell to v8.11.0 ([24ce901](https://github.com/d-zero-dev/linters/commit/24ce901122d6857186b24a24b64207a4825ff6ec))
- **deps:** update dependency cz-customizable to v7.1.0 ([4417ef3](https://github.com/d-zero-dev/linters/commit/4417ef34ead527f2a186c0f9c28e865f1c63824d))
- **deps:** update dependency eslint-plugin-jsdoc to v48.5.2 ([ef3acb8](https://github.com/d-zero-dev/linters/commit/ef3acb8d1de489694b23485988e3de53e17ea12b))
- **deps:** update dependency eslint-plugin-jsdoc to v48.6.0 ([01a553e](https://github.com/d-zero-dev/linters/commit/01a553e9a1b47f7e788eba26cd3aafa596ffe79a))
- **deps:** update dependency eslint-plugin-jsdoc to v48.7.0 ([79367c2](https://github.com/d-zero-dev/linters/commit/79367c2f5aff7528cfac304865b29e6de94469ef))
- **deps:** update dependency postcss-selector-parser to v6.1.1 ([96b1c05](https://github.com/d-zero-dev/linters/commit/96b1c056fb7d0136656a21e742e0f1b9c97f4c73))
- **deps:** update dependency prettier to v3.3.3 ([9e5419d](https://github.com/d-zero-dev/linters/commit/9e5419da83411e61e89731aced5172971f2a98fd))
- **deps:** update dependency stylelint-scss to v6.4.0 ([6b86c8e](https://github.com/d-zero-dev/linters/commit/6b86c8ef6b15fe0d8affbbb06b23024b564311f7))
- **deps:** update dependency stylelint-scss to v6.4.1 ([4bdf84f](https://github.com/d-zero-dev/linters/commit/4bdf84f33e1ca2ea4df4066142a51725b6eec591))
- **deps:** update typescript-eslint monorepo to v7.16.0 ([24ae8e3](https://github.com/d-zero-dev/linters/commit/24ae8e336e086c8df3ceb68a9c52fe4669889e27))
- **deps:** update typescript-eslint monorepo to v7.16.1 ([11074ab](https://github.com/d-zero-dev/linters/commit/11074ab80490ef18ebc8120e8cd9178ff532d784))

# [5.0.0-alpha.39](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.38...v5.0.0-alpha.39) (2024-07-05)

### Bug Fixes

- **lint-staged:** fix including path within a package ([a13a721](https://github.com/d-zero-dev/linters/commit/a13a721e93e15228e3f5e2805ed7b387fa718853))

# [5.0.0-alpha.38](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.37...v5.0.0-alpha.38) (2024-07-05)

### Bug Fixes

- **deps:** update dependency cspell to v8.10.0 ([f2ead6d](https://github.com/d-zero-dev/linters/commit/f2ead6d62a921a5011fb188c5416d8e3c853137a))
- **deps:** update typescript-eslint monorepo to v7.15.0 ([535a8ef](https://github.com/d-zero-dev/linters/commit/535a8ef873dbcd5dfa887d4f25936697d6c7f6b6))

### Features

- **lint-staged:** `ignore`オプションの追加 ([7835aef](https://github.com/d-zero-dev/linters/commit/7835aeff407c7e5f37bc39791da8b2f42206c420))

# [5.0.0-alpha.37](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.36...v5.0.0-alpha.37) (2024-06-28)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.5 ([a68d86f](https://github.com/d-zero-dev/linters/commit/a68d86f54c32a0d04eb31fd3f3d92aa191ff364b))
- **deps:** update dependency eslint-plugin-jsdoc to v48.4.0 ([a93a884](https://github.com/d-zero-dev/linters/commit/a93a88486daa78bf02472cd43fe6962aa9b02ea7))
- **deps:** update dependency eslint-plugin-jsdoc to v48.5.0 ([9695b51](https://github.com/d-zero-dev/linters/commit/9695b51d69c9682bc9d8be4da1aa92fdb3dc3b5e))
- **deps:** update dependency markuplint to v4.9.2 ([e3f3f62](https://github.com/d-zero-dev/linters/commit/e3f3f625f326bbf7520e345dbfdcb2471f5b1f71))
- **deps:** update typescript-eslint monorepo to v7.14.1 ([a89a018](https://github.com/d-zero-dev/linters/commit/a89a018475340fa0041a42379f8806a038c6836c))

### Features

- **stylelint-rules:** `@d-zero/component`ルールの追加 ([2fd23f4](https://github.com/d-zero-dev/linters/commit/2fd23f42fa663a570c4e6537559479717ab5785d))

# [5.0.0-alpha.36](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.35...v5.0.0-alpha.36) (2024-06-24)

### Bug Fixes

- **deps:** update dependency cspell to v8.9.0 ([a457337](https://github.com/d-zero-dev/linters/commit/a457337829d1cea1715e01b2257c199ac9b275d6))
- **deps:** update dependency cspell to v8.9.1 ([8bc1419](https://github.com/d-zero-dev/linters/commit/8bc14194618e866593efe1277ce171938be51806))
- **deps:** update dependency eslint-plugin-jsdoc to v48.2.11 ([a7f0c6f](https://github.com/d-zero-dev/linters/commit/a7f0c6fd36c325a608ec759bc448e79cae277bc5))
- **deps:** update dependency eslint-plugin-jsdoc to v48.2.12 ([fe766a8](https://github.com/d-zero-dev/linters/commit/fe766a8584f5e68bac499639c6e56196e6af4fde))
- **deps:** update dependency eslint-plugin-jsdoc to v48.3.0 ([510c382](https://github.com/d-zero-dev/linters/commit/510c3823370a8dde69c8fa241bbe46c50a48e3d7))
- **deps:** update dependency eslint-plugin-unicorn to v54 ([fad0d15](https://github.com/d-zero-dev/linters/commit/fad0d1558582a0a5d03495b4f74cef2bca671bc5))
- **deps:** update dependency lint-staged to v15.2.6 ([fe93b93](https://github.com/d-zero-dev/linters/commit/fe93b933977e7b9d99060c8b2d6f7c20cdca715c))
- **deps:** update dependency lint-staged to v15.2.7 ([d4a759a](https://github.com/d-zero-dev/linters/commit/d4a759afff5a51dd0b58bdf530b2e9309ff3bb8b))
- **deps:** update dependency prettier to v3.3.2 ([477485a](https://github.com/d-zero-dev/linters/commit/477485a35823fbe93c7267320db1c871b6655e6f))
- **deps:** update dependency stylelint-config-standard to v36.0.1 ([a18e4bd](https://github.com/d-zero-dev/linters/commit/a18e4bd5ae70e9d5a7cf72d35ae176b59b538258))
- **deps:** update dependency stylelint-scss to v6.3.2 ([5077608](https://github.com/d-zero-dev/linters/commit/50776087ad61842cd2296d805d4f976ba154a9f7))
- **deps:** update typescript-eslint monorepo to v7.13.1 ([22a54fd](https://github.com/d-zero-dev/linters/commit/22a54fd28566655a4e8fa7738d1fd503f7c7e18c))

# [5.0.0-alpha.35](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.34...v5.0.0-alpha.35) (2024-06-11)

### Bug Fixes

- **deps:** update typescript-eslint monorepo to v7.13.0 ([f151d1b](https://github.com/d-zero-dev/linters/commit/f151d1b21d00993873cf160279faf467722ae838))

### Features

- **cspell:** replace `ress` with `destyle` ([de19be6](https://github.com/d-zero-dev/linters/commit/de19be6eb0436d0786032f1d5822f8a72cfe1cf2))

# [5.0.0-alpha.34](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.33...v5.0.0-alpha.34) (2024-06-10)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.4 ([eadece1](https://github.com/d-zero-dev/linters/commit/eadece125a4df79c9767b0816d05d58caa38b20f))
- **deps:** update dependency cspell to v8.8.4 ([295db41](https://github.com/d-zero-dev/linters/commit/295db41c98c3bb3cfb1f4e73fbd9ffb1e4b5e477))
- **deps:** update dependency eslint-plugin-jsdoc to v48.2.7 ([778f52b](https://github.com/d-zero-dev/linters/commit/778f52babd0c62fb703e90f84e19052f1614316e))
- **deps:** update dependency eslint-plugin-jsdoc to v48.2.9 ([b070ae8](https://github.com/d-zero-dev/linters/commit/b070ae89c7117d0b3d4a86a1e3b35527ca18dadf))
- **deps:** update dependency markuplint to v4.9.1 ([a614f52](https://github.com/d-zero-dev/linters/commit/a614f52a9ada80e5d91022bb0deca6ecb498e006))
- **deps:** update dependency prettier to v3.3.0 ([5f8dd6c](https://github.com/d-zero-dev/linters/commit/5f8dd6c12d39498ebfbada8014c6d3d01c58a9c0))
- **deps:** update dependency prettier to v3.3.1 ([c0e2bf5](https://github.com/d-zero-dev/linters/commit/c0e2bf5209aa9901eed03c63eb00ec5c91fb7346))
- **deps:** update dependency stylelint-scss to v6.3.1 ([bd0dbc1](https://github.com/d-zero-dev/linters/commit/bd0dbc1bc41497665997654373acce3399e2fe90))
- **deps:** update typescript-eslint monorepo to v7.12.0 ([b724e5b](https://github.com/d-zero-dev/linters/commit/b724e5ba2cdb27632170929e869cde16eb0c7b76))

# [5.0.0-alpha.33](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.32...v5.0.0-alpha.33) (2024-05-29)

### Bug Fixes

- **deps:** update dependency @markuplint/pug-parser to v4.6.3 ([c819ce9](https://github.com/d-zero-dev/linters/commit/c819ce9fb60ec0c1d32f7e619c170bdecb971a1f))
- **deps:** update dependency lint-staged to v15.2.5 ([33e07f5](https://github.com/d-zero-dev/linters/commit/33e07f54778e148a9dbb42963fe1029622e57db8))
- **deps:** update dependency markuplint to v4.9.0 ([675a9a8](https://github.com/d-zero-dev/linters/commit/675a9a85948c942664f5ea88285960bcc061c37b))
- **deps:** update dependency stylelint to v16.6.1 ([9af4a7f](https://github.com/d-zero-dev/linters/commit/9af4a7fc0947286e53a66264caf2702fc7969701))
- **deps:** update typescript-eslint monorepo to v7.11.0 ([6d290c2](https://github.com/d-zero-dev/linters/commit/6d290c26c2f8117a9a2a413af5108d18e475bb75))

# [5.0.0-alpha.32](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.31...v5.0.0-alpha.32) (2024-05-24)

### Bug Fixes

- **cz:** fix for env no use lerna ([789286d](https://github.com/d-zero-dev/linters/commit/789286dde4da56d99c169d537c995c37ba724243))
- **deps:** update dependency cspell to v8.8.3 ([0942ccb](https://github.com/d-zero-dev/linters/commit/0942ccba117082350bf742f7efbcf6054198b084))
- **deps:** update dependency eslint-plugin-jsdoc to v48.2.6 ([aed794f](https://github.com/d-zero-dev/linters/commit/aed794f96417febd0a4c898a947c4eeeafb74fc1))
- **deps:** update dependency eslint-plugin-unicorn to v53 ([c486d08](https://github.com/d-zero-dev/linters/commit/c486d08a22fa225e17f62b6b706a9edfb2c47c84))
- **deps:** update dependency stylelint to v16.6.0 ([e772740](https://github.com/d-zero-dev/linters/commit/e772740ea121a60cefcb8a5e2086ab5ec0c0afc2))

### Features

- **eslint:** disable `unicorn/no-anonymous-default-export` with unicorn update ([e43dd27](https://github.com/d-zero-dev/linters/commit/e43dd2714808827f2d5217821bfb5b9fc715e756))

# [5.0.0-alpha.31](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.30...v5.0.0-alpha.31) (2024-05-23)

### Bug Fixes

- **deps:** update dependency cspell to v8.8.2 ([84924da](https://github.com/d-zero-dev/linters/commit/84924dad918b7974aee78aa3dc6114ef04cdd2d6))
- **deps:** update dependency eslint-plugin-regexp to v2.6.0 ([7f9650a](https://github.com/d-zero-dev/linters/commit/7f9650a96eaee18c059557574e6b2b8357f73054))
- **deps:** update dependency lint-staged to v15.2.4 ([12d17f5](https://github.com/d-zero-dev/linters/commit/12d17f5a03aa2c0c50f052e8422db031fa79e7b3))

### Features

- **markuplint:** replace `recommended` with `recommended-static-html` ([6207ec8](https://github.com/d-zero-dev/linters/commit/6207ec83c2df1fe013b63aa58b57bd9690440870))

# [5.0.0-alpha.30](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.29...v5.0.0-alpha.30) (2024-05-21)

### Bug Fixes

- **commitlint:** fix missing file packaging ([3307b42](https://github.com/d-zero-dev/linters/commit/3307b4293c3079daefbc53362ee282ff3a60da27))

# [5.0.0-alpha.29](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.28...v5.0.0-alpha.29) (2024-05-21)

### Features

- **commitlint:** add autoloading `cz-config` ([e890781](https://github.com/d-zero-dev/linters/commit/e890781abd457b3e7c0eaf3614a600181efaf8b3))

# [5.0.0-alpha.28](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.27...v5.0.0-alpha.28) (2024-05-21)

### Bug Fixes

- **deps:** update typescript-eslint monorepo to v7.10.0 ([4f75523](https://github.com/d-zero-dev/linters/commit/4f755231a02318ec87ddf5c297600283ba71ca0d))

### Features

- **cz:** add ui types as `@d-zero/cz-config/ui` ([a65380c](https://github.com/d-zero-dev/linters/commit/a65380cb4198d6a8d645dc639d8407d9bc2105b6))

# [5.0.0-alpha.27](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.26...v5.0.0-alpha.27) (2024-05-17)

### Bug Fixes

- **deps:** update dependency eslint-plugin-jsdoc to v48.2.5 ([0cbb8a2](https://github.com/d-zero-dev/linters/commit/0cbb8a26e24b230a55c9f252894943ff9e8d8c04))

### Features

- **cz:** remove namespace from a monorepo package name ([70b0c1c](https://github.com/d-zero-dev/linters/commit/70b0c1c3217ab98d5ceb12b79293c3391c94b4ce))

# [5.0.0-alpha.26](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.25...v5.0.0-alpha.26) (2024-05-14)

**Note:** Version bump only for package linters

# [5.0.0-alpha.25](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.24...v5.0.0-alpha.25) (2024-05-13)

### Features

- **stylelint:** allow Custom Properties `var()` to `declaration-property-value-allowed-list` ([455acc1](https://github.com/d-zero-dev/linters/commit/455acc1079fa36ea87177179dab7107dd71e5958))

# [5.0.0-alpha.24](https://github.com/d-zero-dev/linters/compare/v5.0.0-alpha.23...v5.0.0-alpha.24) (2024-05-08)

### Features

- **commitlint:** add `commitlint-config` ([de413b7](https://github.com/d-zero-dev/linters/commit/de413b721e83a9fc07a09b46f6f89aa88192c562))
- **commitlint:** add `commitlint-config` ([3475709](https://github.com/d-zero-dev/linters/commit/347570931d7283926969be3d6bd8697fb396c334))
- **cspell:** add word \"commitlintrc\" ([84a8e5a](https://github.com/d-zero-dev/linters/commit/84a8e5a2c2e0111143e3169d86ebb9bb7522807b))
- **cz:** add `cz-config` ([1292e91](https://github.com/d-zero-dev/linters/commit/1292e91286e3804df24375c3b92590c856c59353))
- **cz:** add `repo` scope ([6372f32](https://github.com/d-zero-dev/linters/commit/6372f32e6dbe2c50dbc601d51db8556e5e33c7e4))
