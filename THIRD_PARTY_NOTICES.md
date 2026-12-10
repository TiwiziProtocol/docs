# Third-party notices — docs

Generated from this repository's committed `package-lock.json` and the packages `npm ci` installs from it (`node third-party-notices.mjs`, kept with the publication tooling in the coordination repository). Every lockfile entry is listed, transitive dependencies included. **Tool-generated, not legal advice**: licence expressions are taken from each package's metadata and licence file; they have not been reviewed by counsel. Third-party material keeps its own licence; nothing here relicenses it.

Lockfile SHA-256: `d09b52ed8bdd042e153a0ed837442038f95620c4779777222e844e8380ce4383`

- Runtime (non-development) third-party packages: 209
- Development-only third-party packages (build and test; not redistributed by this repository): 379
- Tiwizi packages from this or another Tiwizi repository: 0

## Licence summary (runtime)

| Licence                                  | Packages |
| ---------------------------------------- | -------: |
| MIT                                      |      167 |
| Apache-2.0                               |       19 |
| LGPL-3.0-or-later                        |       10 |
| ISC                                      |        4 |
| Apache-2.0 AND LGPL-3.0-or-later         |        3 |
| BSD-3-Clause                             |        2 |
| Apache-2.0 AND LGPL-3.0-or-later AND MIT |        1 |
| CC-BY-4.0                                |        1 |
| MPL-2.0                                  |        1 |
| 0BSD                                     |        1 |

## Runtime packages

| Package                                           | Version      | Licence                                  | Copyright (from licence file)                                                                                                                                                               | Licence file SHA-256 |
| ------------------------------------------------- | ------------ | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| @babel/code-frame                                 | 7.29.17      | MIT                                      | Copyright (c) 2014-present Sebastian McKenzie and other contributors                                                                                                                        | `117da2af0d4ce0fe…`  |
| @babel/helper-validator-identifier                | 7.29.17      | MIT                                      | Copyright (c) 2014-present Sebastian McKenzie and other contributors                                                                                                                        | `117da2af0d4ce0fe…`  |
| @emnapi/runtime                                   | 1.11.3       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @img/colour                                       | 1.1.0        | MIT                                      | Copyright (c) 2012 Heather Arthur; Copyright (c) 2011-2016 Heather Arthur <fayearthur@gmail.com>.; Copyright (c) 2016-2021 Josh Junon <josh@junon.me>.                                      | `e2eaa4603c14cb26…`  |
| @img/sharp-darwin-arm64                           | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-darwin-x64                             | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-freebsd-wasm32                         | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-darwin-arm64                   | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-darwin-x64                     | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-arm                      | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-arm64                    | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-ppc64                    | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-riscv64                  | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-s390x                    | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linux-x64                      | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linuxmusl-arm64                | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-libvips-linuxmusl-x64                  | 1.3.5        | LGPL-3.0-or-later                        | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-arm                              | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-arm64                            | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-ppc64                            | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-riscv64                          | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-s390x                            | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linux-x64                              | 0.35.6       | Apache-2.0                               | Copyright [yyyy] [name of copyright owner]                                                                                                                                                  | `73ba74dfaa520b49…`  |
| @img/sharp-linuxmusl-arm64                        | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-linuxmusl-x64                          | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-wasm32                                 | 0.35.6       | Apache-2.0 AND LGPL-3.0-or-later AND MIT | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-webcontainers-wasm32                   | 0.35.6       | Apache-2.0                               | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-win32-arm64                            | 0.35.6       | Apache-2.0 AND LGPL-3.0-or-later         | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-win32-ia32                             | 0.35.6       | Apache-2.0 AND LGPL-3.0-or-later         | no licence file in package                                                                                                                                                                  | —                    |
| @img/sharp-win32-x64                              | 0.35.6       | Apache-2.0 AND LGPL-3.0-or-later         | no licence file in package                                                                                                                                                                  | —                    |
| @mdx-js/mdx                                       | 3.1.1        | MIT                                      | Copyright (c) 2017 Compositor, Inc. and Vercel, Inc.                                                                                                                                        | `a68016580b554a54…`  |
| @mdx-js/react                                     | 3.1.1        | MIT                                      | Copyright (c) 2017 Compositor and Vercel, Inc.                                                                                                                                              | `c274d2be30a4def0…`  |
| @next/env                                         | 16.5.1       | MIT                                      | Copyright (c) 2025 Vercel, Inc.                                                                                                                                                             | `ee765244e2d59f52…`  |
| @next/safe-image-optimization                     | 0.0.5        | MIT                                      | Copyright (c) 2026 Vercel, Inc.                                                                                                                                                             | `592702a2a974fdaf…`  |
| @next/safe-image-optimization-darwin-arm64        | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-darwin-x64          | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-freebsd-wasm        | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-linux-arm64-gnu     | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-linux-arm64-musl    | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-linux-riscv64-gnu   | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-linux-x64-gnu       | 0.0.5        | MIT                                      | Copyright (c) 2026 Vercel, Inc.                                                                                                                                                             | `592702a2a974fdaf…`  |
| @next/safe-image-optimization-linux-x64-musl      | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-webcontainers-wasm  | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-win32-arm64-msvc    | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/safe-image-optimization-win32-x64-msvc      | 0.0.5        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-darwin-arm64                            | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-darwin-x64                              | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-linux-arm64-gnu                         | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-linux-arm64-musl                        | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-linux-x64-gnu                           | 16.5.1       | MIT                                      | Copyright (c) 2025 Vercel, Inc.                                                                                                                                                             | `ee765244e2d59f52…`  |
| @next/swc-linux-x64-musl                          | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-win32-arm64-msvc                        | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @next/swc-win32-x64-msvc                          | 16.5.1       | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| @playwright/test                                  | 1.65.2       | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `45873d00a0dd2435…`  |
| @swc/helpers                                      | 0.5.24       | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `d96eba1f1881334d…`  |
| @types/debug                                      | 4.1.13       | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/estree                                     | 1.0.11       | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/estree-jsx                                 | 1.0.5        | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/hast                                       | 3.0.5        | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/mdast                                      | 4.0.4        | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/mdx                                        | 2.0.14       | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/ms                                         | 2.1.0        | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/react                                      | 19.3.3       | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/unist                                      | 3.0.3        | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @types/unist                                      | 2.0.11       | MIT                                      | Copyright (c) Microsoft Corporation.                                                                                                                                                        | `c2cfccb812fe4821…`  |
| @ungap/structured-clone                           | 1.4.0        | ISC                                      | Copyright (c) 2021, Andrea Giammarchi, @WebReflection; copyright notice and this permission notice appear in all copies.                                                                    | `dc6d4961d8b6ee74…`  |
| acorn                                             | 8.19.0       | MIT                                      | Copyright (C) 2012-2022 by various contributors (see AUTHORS)                                                                                                                               | `76a876cf886ff9be…`  |
| acorn-jsx                                         | 5.3.2        | MIT                                      | Copyright (C) 2012-2017 by Ingvar Stepanyan                                                                                                                                                 | `cfa72b62b9ae1730…`  |
| astring                                           | 1.9.0        | MIT                                      | Copyright (c) 2015, David Bonnet <david@bonnet.cc>                                                                                                                                          | `d7e882d386050a13…`  |
| bail                                              | 2.0.2        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| baseline-browser-mapping                          | 2.11.43      | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `c71d239df91726fc…`  |
| caniuse-lite                                      | 1.0.30001832 | CC-BY-4.0                                | copyright and certain other rights. Our licenses are; copyright--then that use is not regulated by the license. Our                                                                         | `fd3a263fe19ed8fa…`  |
| ccount                                            | 2.0.1        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| character-entities                                | 2.0.2        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| character-entities-html4                          | 2.1.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| character-entities-legacy                         | 3.0.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| character-reference-invalid                       | 2.0.1        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| client-only                                       | 0.0.1        | MIT                                      | no licence file in package                                                                                                                                                                  | —                    |
| collapse-white-space                              | 2.1.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| comma-separated-tokens                            | 2.0.3        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| csstype                                           | 3.2.4        | MIT                                      | Copyright (c) 2017-2018 Fredrik Nicol                                                                                                                                                       | `11d55bd4541c75ee…`  |
| debug                                             | 4.4.3        | MIT                                      | Copyright (c) 2014-2017 TJ Holowaychuk <tj@vision-media.ca>; Copyright (c) 2018-2021 Josh Junon                                                                                             | `3a61c6c96caf5c1d…`  |
| decode-named-character-reference                  | 1.3.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| dequal                                            | 2.0.3        | MIT                                      | Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)                                                                                                                          | `306fa513e39b23a6…`  |
| detect-libc                                       | 2.1.2        | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `b40930bbcf80744c…`  |
| devlop                                            | 1.1.0        | MIT                                      | Copyright (c) 2023 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `6f296a5eccc1dc96…`  |
| esast-util-from-estree                            | 2.0.0        | MIT                                      | Copyright (c) 2021 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `807a88522a850092…`  |
| esast-util-from-js                                | 2.0.1        | MIT                                      | Copyright (c) 2022 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `e620971c29d750df…`  |
| escape-string-regexp                              | 5.0.0        | MIT                                      | Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)                                                                                                             | `5c932d88256b4ab9…`  |
| estree-util-attach-comments                       | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| estree-util-build-jsx                             | 3.0.1        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| estree-util-is-identifier-name                    | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| estree-util-scope                                 | 1.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| estree-util-to-js                                 | 2.0.0        | MIT                                      | Copyright (c) 2022 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `e620971c29d750df…`  |
| estree-util-visit                                 | 2.0.0        | MIT                                      | Copyright (c) 2021 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `807a88522a850092…`  |
| estree-walker                                     | 3.0.3        | MIT                                      | Copyright (c) 2015-20 [these people](https://github.com/Rich-Harris/estree-walker/graphs/contributors)                                                                                      | `8a6dcbabe7179f9c…`  |
| extend                                            | 3.0.2        | MIT                                      | Copyright (c) 2014 Stefan Thomas                                                                                                                                                            | `97af7428f93afbab…`  |
| hast-util-to-estree                               | 3.1.4        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| hast-util-to-jsx-runtime                          | 2.3.7        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| hast-util-whitespace                              | 3.0.0        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| inline-style-parser                               | 0.2.9        | MIT                                      | Copyright (c) 2012 TJ Holowaychuk <tj@vision-media.ca>                                                                                                                                      | `395c95f20598da65…`  |
| is-alphabetical                                   | 2.0.1        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| is-alphanumerical                                 | 2.0.1        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| is-decimal                                        | 2.0.1        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| is-hexadecimal                                    | 2.0.1        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| is-plain-obj                                      | 4.1.0        | MIT                                      | Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)                                                                                                             | `5c932d88256b4ab9…`  |
| js-tokens                                         | 4.0.0        | MIT                                      | Copyright (c) 2014, 2015, 2016, 2017, 2018 Simon Lydell                                                                                                                                     | `2213d91c606205c7…`  |
| longest-streak                                    | 3.1.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <mailto:tituswormer@gmail.com>                                                                                                                              | `9f084fac69d8cf1e…`  |
| markdown-extensions                               | 2.0.0        | MIT                                      | Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)                                                                                                             | `5c932d88256b4ab9…`  |
| markdown-table                                    | 3.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-find-and-replace                       | 3.0.5        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-from-markdown                          | 2.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm                                    | 3.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm-autolink-literal                   | 2.1.2        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm-footnote                           | 2.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm-strikethrough                      | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm-table                              | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-gfm-task-list-item                     | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-mdx                                    | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| mdast-util-mdx-expression                         | 2.0.1        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| mdast-util-mdx-jsx                                | 3.2.2        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-mdxjs-esm                              | 2.0.1        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| mdast-util-phrasing                               | 4.1.0        | MIT                                      | Copyright (c) 2017 Titus Wormer <tituswormer@gmail.com>; Copyright (c) 2017 Victor Felder <victor@draft.li>                                                                                 | `b6d1a4e1831b177a…`  |
| mdast-util-to-hast                                | 13.2.2       | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-to-markdown                            | 2.2.6        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| mdast-util-to-string                              | 4.0.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| micromark                                         | 4.0.3        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-core-commonmark                         | 2.0.4        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-extension-gfm                           | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-gfm-autolink-literal          | 2.1.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-gfm-footnote                  | 2.1.0        | MIT                                      | Copyright (c) 2021 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `807a88522a850092…`  |
| micromark-extension-gfm-strikethrough             | 2.1.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-gfm-table                     | 2.1.2        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-extension-gfm-tagfilter                 | 2.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-gfm-task-list-item            | 2.1.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-mdx-expression                | 3.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-extension-mdx-jsx                       | 3.0.2        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-mdx-md                        | 2.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-mdxjs                         | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-extension-mdxjs-esm                     | 3.0.0        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `536804b3adbff17d…`  |
| micromark-factory-destination                     | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-factory-label                           | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-factory-mdx-expression                  | 2.0.3        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-factory-space                           | 2.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-factory-title                           | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-factory-whitespace                      | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-character                          | 2.1.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-chunked                            | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-classify-character                 | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-combine-extensions                 | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-decode-numeric-character-reference | 2.0.2        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-decode-string                      | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-edit-map                           | 1.0.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-encode                             | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-events-to-acorn                    | 2.0.3        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-html-tag-name                      | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-normalize-identifier               | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-resolve-all                        | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-sanitize-uri                       | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-subtokenize                        | 2.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-symbol                             | 2.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| micromark-util-types                              | 2.0.3        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| ms                                                | 2.1.3        | MIT                                      | Copyright (c) 2020 Vercel, Inc.                                                                                                                                                             | `1662fae9b5314d11…`  |
| nanoid                                            | 3.3.20       | MIT                                      | Copyright 2017 Andrey Sitnik <andrey@sitnik.ru>; COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER                                                             | `da4db1480d9beea3…`  |
| next                                              | 16.5.1       | MIT                                      | Copyright (c) 2025 Vercel, Inc.                                                                                                                                                             | `ee765244e2d59f52…`  |
| next-mdx-remote                                   | 6.0.0        | MPL-2.0                                  | Copyright (c) 2020 HashiCorp, Inc.; (c) under Patent Claims infringed by Covered Software in the absence of                                                                                 | `eeee9e927d803947…`  |
| parse-entities                                    | 4.0.2        | MIT                                      | Copyright (c) Titus Wormer <mailto:tituswormer@gmail.com>                                                                                                                                   | `5d0698266086f217…`  |
| picocolors                                        | 1.1.1        | ISC                                      | Copyright (c) 2021-2024 Oleksii Raspopov, Kostiantyn Denysov, Anton Verinov; copyright notice and this permission notice appear in all copies.                                              | `6582629e29794668…`  |
| playwright                                        | 1.65.2       | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `45873d00a0dd2435…`  |
| playwright-core                                   | 1.65.2       | Apache-2.0                               | copyright notice that is included in or attached to the work; copyright license to reproduce, prepare Derivative Works of,; (c) You must retain, in the Source form of any Derivative Works | `45873d00a0dd2435…`  |
| postcss                                           | 8.5.23       | MIT                                      | Copyright 2013 Andrey Sitnik <andrey@sitnik.es>; COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER                                                             | `5be1f3465bba68a6…`  |
| property-information                              | 7.2.0        | MIT                                      | Copyright (c) Titus Wormer <mailto:tituswormer@gmail.com>                                                                                                                                   | `5d0698266086f217…`  |
| react                                             | 19.3.1       | MIT                                      | Copyright (c) Meta Platforms, Inc. and affiliates.                                                                                                                                          | `da6d3703ed11cbe4…`  |
| react-dom                                         | 19.3.1       | MIT                                      | Copyright (c) Meta Platforms, Inc. and affiliates.                                                                                                                                          | `da6d3703ed11cbe4…`  |
| recma-build-jsx                                   | 1.0.0        | MIT                                      | Copyright (c) Titus Wormer                                                                                                                                                                  | `e18cf5173e928f80…`  |
| recma-jsx                                         | 1.0.1        | MIT                                      | Copyright (c) Titus Wormer                                                                                                                                                                  | `e18cf5173e928f80…`  |
| recma-parse                                       | 1.0.0        | MIT                                      | Copyright (c) Titus Wormer                                                                                                                                                                  | `e18cf5173e928f80…`  |
| recma-stringify                                   | 1.0.0        | MIT                                      | Copyright (c) Titus Wormer                                                                                                                                                                  | `e18cf5173e928f80…`  |
| rehype-recma                                      | 1.0.0        | MIT                                      | Copyright (c) Titus Wormer                                                                                                                                                                  | `e18cf5173e928f80…`  |
| remark-gfm                                        | 4.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| remark-mdx                                        | 3.1.1        | MIT                                      | Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `a18bf7b2118ad99e…`  |
| remark-parse                                      | 11.0.0       | MIT                                      | Copyright (c) 2014 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `413654b0a78b9866…`  |
| remark-rehype                                     | 11.1.2       | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| remark-stringify                                  | 11.0.0       | MIT                                      | Copyright (c) 2014 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `413654b0a78b9866…`  |
| scheduler                                         | 0.28.0       | MIT                                      | Copyright (c) Meta Platforms, Inc. and affiliates.                                                                                                                                          | `da6d3703ed11cbe4…`  |
| semver                                            | 7.8.6        | ISC                                      | Copyright (c) Isaac Z. Schlueter and Contributors; copyright notice and this permission notice appear in all copies.                                                                        | `4ec3d4c66cd87f5c…`  |
| sharp                                             | 0.35.6       | Apache-2.0                               | Copyright [yyyy] [name of copyright owner]                                                                                                                                                  | `73ba74dfaa520b49…`  |
| source-map                                        | 0.7.6        | BSD-3-Clause                             | Copyright (c) 2009-2011, Mozilla Foundation and contributors                                                                                                                                | `6cb0631f71c77497…`  |
| source-map-js                                     | 1.3.0        | BSD-3-Clause                             | Copyright (c) 2009-2011, Mozilla Foundation and contributors                                                                                                                                | `6cb0631f71c77497…`  |
| space-separated-tokens                            | 2.0.2        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| stringify-entities                                | 4.0.5        | MIT                                      | Copyright (c) Titus Wormer <mailto:tituswormer@gmail.com>                                                                                                                                   | `5d0698266086f217…`  |
| style-to-object                                   | 2.0.2        | MIT                                      | Copyright (c) 2017 Menglin "Mark" Xu <mark@remarkablemark.org>                                                                                                                              | `896c9fd6b5fc48ac…`  |
| styled-jsx                                        | 5.1.6        | MIT                                      | Copyright (c) 2016-present Vercel, Inc.                                                                                                                                                     | `24d4a4580df855c3…`  |
| trim-lines                                        | 3.0.1        | MIT                                      | Copyright (c) 2015 Titus Wormer <mailto:tituswormer@gmail.com>                                                                                                                              | `9f084fac69d8cf1e…`  |
| trough                                            | 2.2.0        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `6c03fd41cfd7c92d…`  |
| tslib                                             | 2.9.1        | 0BSD                                     | no licence file in package                                                                                                                                                                  | —                    |
| unified                                           | 11.0.5       | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `05811400116ed61f…`  |
| unist-util-is                                     | 6.0.1        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `82974dbf2639d13e…`  |
| unist-util-position                               | 5.0.0        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `63cb98b3f6abfb3c…`  |
| unist-util-position-from-estree                   | 2.0.0        | MIT                                      | Copyright (c) 2021 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `807a88522a850092…`  |
| unist-util-remove                                 | 4.0.0        | MIT                                      | Copyright (c) 2016 Eugene Sharygin                                                                                                                                                          | `c6e4778fe285e5a5…`  |
| unist-util-stringify-position                     | 4.0.0        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |
| unist-util-visit                                  | 5.2.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| unist-util-visit-parents                          | 6.1.0        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| vfile                                             | 6.0.3        | MIT                                      | Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `05811400116ed61f…`  |
| vfile-matter                                      | 5.0.1        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| vfile-message                                     | 4.0.4        | MIT                                      | Copyright (c) Titus Wormer <tituswormer@gmail.com>                                                                                                                                          | `dd1081884a929528…`  |
| yaml                                              | 2.9.1        | ISC                                      | Copyright Eemeli Aro <eemeli@gmail.com>                                                                                                                                                     | `5bba27375d93e911…`  |
| zwitch                                            | 2.0.4        | MIT                                      | Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>                                                                                                                                     | `ca4662cb5d1b738f…`  |

## Development-only packages

| Licence       | Packages |
| ------------- | -------: |
| MIT           |      322 |
| Apache-2.0    |       18 |
| MPL-2.0       |       14 |
| ISC           |       14 |
| BSD-2-Clause  |        7 |
| BlueOak-1.0.0 |        2 |
| BSD-3-Clause  |        1 |
| CC0-1.0       |        1 |

<details><summary>All development-only packages</summary>

| Package                                     | Version      | Licence       |
| ------------------------------------------- | ------------ | ------------- |
| @axe-core/playwright                        | 4.14.1       | MPL-2.0       |
| @babel/compat-data                          | 7.29.17      | MIT           |
| @babel/core                                 | 7.29.17      | MIT           |
| @babel/generator                            | 7.29.17      | MIT           |
| @babel/helper-compilation-targets           | 7.29.17      | MIT           |
| @babel/helper-globals                       | 7.29.17      | MIT           |
| @babel/helper-module-imports                | 7.29.17      | MIT           |
| @babel/helper-module-transforms             | 7.29.17      | MIT           |
| @babel/helper-string-parser                 | 7.29.17      | MIT           |
| @babel/helper-validator-option              | 7.29.17      | MIT           |
| @babel/helpers                              | 7.29.17      | MIT           |
| @babel/parser                               | 7.29.18      | MIT           |
| @babel/template                             | 7.29.17      | MIT           |
| @babel/traverse                             | 7.29.18      | MIT           |
| @babel/types                                | 7.29.18      | MIT           |
| @cacheable/memory                           | 2.2.0        | MIT           |
| @cacheable/utils                            | 2.5.0        | MIT           |
| @eslint-community/eslint-utils              | 4.10.1       | MIT           |
| @eslint-community/eslint-utils              | 4.9.1        | MIT           |
| @eslint-community/regexpp                   | 4.12.4       | MIT           |
| @eslint/config-array                        | 0.23.7       | Apache-2.0    |
| @eslint/config-helpers                      | 0.7.0        | Apache-2.0    |
| @eslint/core                                | 1.2.1        | Apache-2.0    |
| @eslint/object-schema                       | 3.0.5        | Apache-2.0    |
| @eslint/plugin-kit                          | 0.7.3        | Apache-2.0    |
| @humanfs/core                               | 0.19.2       | Apache-2.0    |
| @humanfs/node                               | 0.16.8       | Apache-2.0    |
| @humanfs/types                              | 0.15.0       | Apache-2.0    |
| @humanwhocodes/module-importer              | 1.0.1        | Apache-2.0    |
| @humanwhocodes/retry                        | 0.4.3        | Apache-2.0    |
| @isaacs/nonrecursive-glob-match             | 1.1.0        | BlueOak-1.0.0 |
| @jridgewell/gen-mapping                     | 0.3.13       | MIT           |
| @jridgewell/remapping                       | 2.3.5        | MIT           |
| @jridgewell/resolve-uri                     | 3.1.3        | MIT           |
| @jridgewell/sourcemap-codec                 | 1.6.0        | MIT           |
| @jridgewell/trace-mapping                   | 0.3.31       | MIT           |
| @keyv/bigmap                                | 1.3.1        | MIT           |
| @keyv/serialize                             | 1.1.1        | MIT           |
| @next/eslint-plugin-next                    | 16.5.1       | MIT           |
| @nodelib/fs.scandir                         | 2.1.5        | MIT           |
| @nodelib/fs.stat                            | 2.0.5        | MIT           |
| @nodelib/fs.walk                            | 1.2.8        | MIT           |
| @nolyfill/is-core-module                    | 1.0.39       | MIT           |
| @oxc-project/types                          | 0.161.0      | MIT           |
| @rolldown/binding-android-arm-eabi          | 1.4.0        | MIT           |
| @rolldown/binding-android-arm64             | 1.4.0        | MIT           |
| @rolldown/binding-darwin-arm64              | 1.4.0        | MIT           |
| @rolldown/binding-darwin-x64                | 1.4.0        | MIT           |
| @rolldown/binding-freebsd-x64               | 1.4.0        | MIT           |
| @rolldown/binding-linux-arm-gnueabihf       | 1.4.0        | MIT           |
| @rolldown/binding-linux-arm64-gnu           | 1.4.0        | MIT           |
| @rolldown/binding-linux-arm64-musl          | 1.4.0        | MIT           |
| @rolldown/binding-linux-ppc64-gnu           | 1.4.0        | MIT           |
| @rolldown/binding-linux-s390x-gnu           | 1.4.0        | MIT           |
| @rolldown/binding-linux-x64-gnu             | 1.4.0        | MIT           |
| @rolldown/binding-linux-x64-musl            | 1.4.0        | MIT           |
| @rolldown/binding-openharmony-arm64         | 1.4.0        | MIT           |
| @rolldown/binding-wasm32-wasi               | 1.4.0        | MIT           |
| @rolldown/binding-win32-arm64-msvc          | 1.4.0        | MIT           |
| @rolldown/binding-win32-x64-msvc            | 1.4.0        | MIT           |
| @rolldown/pluginutils                       | 1.1.2        | MIT           |
| @rtsao/scc                                  | 1.1.0        | MIT           |
| @types/chai                                 | 5.2.3        | MIT           |
| @types/deep-eql                             | 4.0.2        | MIT           |
| @types/esrecurse                            | 4.3.1        | MIT           |
| @types/json-schema                          | 7.0.15       | MIT           |
| @types/json5                                | 0.0.29       | MIT           |
| @types/node                                 | 24.19.4      | MIT           |
| @types/react-dom                            | 19.3.0       | MIT           |
| @typescript-eslint/eslint-plugin            | 8.75.0       | MIT           |
| @typescript-eslint/parser                   | 8.75.0       | MIT           |
| @typescript-eslint/project-service          | 8.75.0       | MIT           |
| @typescript-eslint/scope-manager            | 8.75.0       | MIT           |
| @typescript-eslint/tsconfig-utils           | 8.75.0       | MIT           |
| @typescript-eslint/type-utils               | 8.75.0       | MIT           |
| @typescript-eslint/types                    | 8.75.0       | MIT           |
| @typescript-eslint/typescript-estree        | 8.75.0       | MIT           |
| @typescript-eslint/utils                    | 8.75.0       | MIT           |
| @typescript-eslint/visitor-keys             | 8.75.0       | MIT           |
| @unrs/resolver-binding-android-arm-eabi     | 1.13.0       | MIT           |
| @unrs/resolver-binding-android-arm64        | 1.13.0       | MIT           |
| @unrs/resolver-binding-darwin-arm64         | 1.13.0       | MIT           |
| @unrs/resolver-binding-darwin-x64           | 1.13.0       | MIT           |
| @unrs/resolver-binding-freebsd-x64          | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-arm-gnueabihf  | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-arm-musleabihf | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-arm64-gnu      | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-arm64-musl     | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-loong64-gnu    | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-loong64-musl   | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-ppc64-gnu      | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-riscv64-gnu    | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-riscv64-musl   | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-s390x-gnu      | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-x64-gnu        | 1.13.0       | MIT           |
| @unrs/resolver-binding-linux-x64-musl       | 1.13.0       | MIT           |
| @unrs/resolver-binding-openharmony-arm64    | 1.13.0       | MIT           |
| @unrs/resolver-binding-win32-arm64-msvc     | 1.13.0       | MIT           |
| @unrs/resolver-binding-win32-ia32-msvc      | 1.13.0       | MIT           |
| @unrs/resolver-binding-win32-x64-msvc       | 1.13.0       | MIT           |
| @vitest/mocker                              | 5.1.2        | MIT           |
| @vitest/spy                                 | 5.1.2        | MIT           |
| ajv                                         | 6.15.0       | MIT           |
| aria-query                                  | 5.3.2        | Apache-2.0    |
| array-buffer-byte-length                    | 1.0.2        | MIT           |
| array-includes                              | 3.2.0        | MIT           |
| array.prototype.findlast                    | 1.2.5        | MIT           |
| array.prototype.findlastindex               | 1.2.6        | MIT           |
| array.prototype.flat                        | 1.3.3        | MIT           |
| array.prototype.flatmap                     | 1.3.3        | MIT           |
| array.prototype.tosorted                    | 1.1.4        | MIT           |
| arraybuffer.prototype.slice                 | 1.0.4        | MIT           |
| assertion-error                             | 2.0.1        | MIT           |
| ast-types-flow                              | 0.0.8        | MIT           |
| async-function                              | 1.0.0        | MIT           |
| available-typed-arrays                      | 1.0.7        | MIT           |
| axe-core                                    | 4.14.1       | MPL-2.0       |
| axobject-query                              | 4.1.0        | Apache-2.0    |
| balanced-match                              | 4.0.4        | MIT           |
| balanced-match                              | 1.0.2        | MIT           |
| brace-expansion                             | 5.1.4        | MIT           |
| brace-expansion                             | 1.1.22       | MIT           |
| braces                                      | 3.0.3        | MIT           |
| browserslist                                | 4.29.6       | MIT           |
| cacheable                                   | 2.5.0        | MIT           |
| call-bind                                   | 1.0.9        | MIT           |
| call-bind-apply-helpers                     | 1.0.2        | MIT           |
| call-bound                                  | 1.0.4        | MIT           |
| chai                                        | 6.3.0        | MIT           |
| concat-map                                  | 0.0.1        | MIT           |
| convert-source-map                          | 2.0.0        | MIT           |
| cross-spawn                                 | 7.1.2        | MIT           |
| damerau-levenshtein                         | 1.0.8        | BSD-2-Clause  |
| data-view-buffer                            | 1.0.2        | MIT           |
| data-view-byte-length                       | 1.0.2        | MIT           |
| data-view-byte-offset                       | 1.0.1        | MIT           |
| debug                                       | 3.2.7        | MIT           |
| debug                                       | 3.2.7        | MIT           |
| debug                                       | 3.2.7        | MIT           |
| deep-is                                     | 0.1.4        | MIT           |
| define-data-property                        | 1.1.4        | MIT           |
| define-properties                           | 1.2.1        | MIT           |
| doctrine                                    | 2.1.0        | Apache-2.0    |
| dunder-proto                                | 1.0.1        | MIT           |
| electron-to-chromium                        | 1.5.503      | ISC           |
| emoji-regex                                 | 9.2.2        | MIT           |
| es-abstract                                 | 1.24.2       | MIT           |
| es-abstract-get                             | 1.0.0        | MIT           |
| es-define-property                          | 1.0.1        | MIT           |
| es-errors                                   | 1.3.0        | MIT           |
| es-iterator-helpers                         | 1.4.0        | MIT           |
| es-module-lexer                             | 2.3.2        | MIT           |
| es-object-atoms                             | 1.1.2        | MIT           |
| es-set-tostringtag                          | 2.1.0        | MIT           |
| es-shim-unscopables                         | 1.1.0        | MIT           |
| es-to-primitive                             | 1.3.4        | MIT           |
| escalade                                    | 3.2.0        | MIT           |
| escape-string-regexp                        | 4.0.0        | MIT           |
| eslint                                      | 10.16.0      | MIT           |
| eslint-config-next                          | 16.5.1       | MIT           |
| eslint-import-resolver-node                 | 0.3.10       | MIT           |
| eslint-import-resolver-typescript           | 3.10.1       | ISC           |
| eslint-module-utils                         | 2.14.0       | MIT           |
| eslint-plugin-import                        | 2.32.0       | MIT           |
| eslint-plugin-jsx-a11y                      | 6.10.2       | MIT           |
| eslint-plugin-react                         | 7.37.5       | MIT           |
| eslint-plugin-react-hooks                   | 7.1.1        | MIT           |
| eslint-scope                                | 9.1.2        | BSD-2-Clause  |
| eslint-visitor-keys                         | 3.4.3        | Apache-2.0    |
| eslint-visitor-keys                         | 3.4.3        | Apache-2.0    |
| eslint-visitor-keys                         | 5.0.1        | Apache-2.0    |
| espree                                      | 11.2.0       | BSD-2-Clause  |
| esquery                                     | 1.7.0        | BSD-3-Clause  |
| esrecurse                                   | 4.3.0        | BSD-2-Clause  |
| estraverse                                  | 5.3.0        | BSD-2-Clause  |
| esutils                                     | 2.0.3        | BSD-2-Clause  |
| expect-type                                 | 1.4.0        | Apache-2.0    |
| fast-deep-equal                             | 3.1.3        | MIT           |
| fast-glob                                   | 3.3.1        | MIT           |
| fast-json-stable-stringify                  | 2.1.0        | MIT           |
| fast-levenshtein                            | 2.0.6        | MIT           |
| fastq                                       | 1.20.3       | ISC           |
| fdir                                        | 6.5.0        | MIT           |
| file-entry-cache                            | 11.1.5       | MIT           |
| fill-range                                  | 7.1.1        | MIT           |
| find-up                                     | 5.0.0        | MIT           |
| flat-cache                                  | 6.1.23       | MIT           |
| flatted                                     | 3.6.1        | ISC           |
| for-each                                    | 0.3.5        | MIT           |
| fsevents                                    | 2.3.3        | MIT           |
| function-bind                               | 1.1.2        | MIT           |
| function.prototype.name                     | 1.2.0        | MIT           |
| functions-have-names                        | 1.2.3        | MIT           |
| generator-function                          | 2.0.1        | MIT           |
| gensync                                     | 1.0.0-beta.2 | MIT           |
| get-intrinsic                               | 1.3.0        | MIT           |
| get-proto                                   | 1.0.1        | MIT           |
| get-symbol-description                      | 1.1.0        | MIT           |
| get-tsconfig                                | 4.14.7       | MIT           |
| glob-parent                                 | 5.1.2        | ISC           |
| glob-parent                                 | 6.0.2        | ISC           |
| globals                                     | 16.4.0       | MIT           |
| globalthis                                  | 1.0.4        | MIT           |
| gopd                                        | 1.2.0        | MIT           |
| has-bigints                                 | 1.1.0        | MIT           |
| has-property-descriptors                    | 1.0.2        | MIT           |
| has-proto                                   | 1.2.0        | MIT           |
| has-symbols                                 | 1.1.0        | MIT           |
| has-tostringtag                             | 1.0.2        | MIT           |
| hashery                                     | 1.5.1        | MIT           |
| hasown                                      | 2.0.4        | MIT           |
| hermes-estree                               | 0.25.1       | MIT           |
| hermes-parser                               | 0.25.1       | MIT           |
| hookified                                   | 1.15.1       | MIT           |
| hookified                                   | 2.2.0        | MIT           |
| ignore                                      | 7.0.17       | MIT           |
| ignore                                      | 5.3.2        | MIT           |
| imurmurhash                                 | 0.1.4        | MIT           |
| internal-slot                               | 1.1.0        | MIT           |
| is-array-buffer                             | 3.0.5        | MIT           |
| is-async-function                           | 2.1.1        | MIT           |
| is-bigint                                   | 1.1.0        | MIT           |
| is-boolean-object                           | 1.2.2        | MIT           |
| is-bun-module                               | 2.0.0        | MIT           |
| is-callable                                 | 1.2.7        | MIT           |
| is-core-module                              | 2.18.0       | MIT           |
| is-data-view                                | 1.0.2        | MIT           |
| is-date-object                              | 1.1.0        | MIT           |
| is-document.all                             | 1.0.0        | MIT           |
| is-extglob                                  | 2.1.1        | MIT           |
| is-finalizationregistry                     | 1.1.1        | MIT           |
| is-generator-function                       | 1.1.2        | MIT           |
| is-glob                                     | 4.0.3        | MIT           |
| is-map                                      | 2.0.3        | MIT           |
| is-negative-zero                            | 2.0.3        | MIT           |
| is-number                                   | 7.0.0        | MIT           |
| is-number-object                            | 1.1.1        | MIT           |
| is-regex                                    | 1.2.1        | MIT           |
| is-set                                      | 2.0.3        | MIT           |
| is-shared-array-buffer                      | 1.0.4        | MIT           |
| is-string                                   | 1.1.1        | MIT           |
| is-symbol                                   | 1.1.1        | MIT           |
| is-typed-array                              | 1.1.15       | MIT           |
| is-weakmap                                  | 2.0.2        | MIT           |
| is-weakref                                  | 1.1.1        | MIT           |
| is-weakset                                  | 2.0.4        | MIT           |
| isarray                                     | 2.0.5        | MIT           |
| isexe                                       | 2.0.0        | ISC           |
| iterator.prototype                          | 1.1.5        | MIT           |
| jsesc                                       | 3.1.0        | MIT           |
| json-schema-traverse                        | 0.4.1        | MIT           |
| json-stable-stringify-without-jsonify       | 1.0.1        | MIT           |
| json5                                       | 2.2.3        | MIT           |
| json5                                       | 1.0.2        | MIT           |
| jsx-ast-utils                               | 3.3.5        | MIT           |
| keyv                                        | 5.6.0        | MIT           |
| language-subtag-registry                    | 0.3.23       | CC0-1.0       |
| language-tags                               | 1.0.9        | MIT           |
| levn                                        | 0.4.1        | MIT           |
| lightningcss                                | 1.33.0       | MPL-2.0       |
| lightningcss-android-arm64                  | 1.33.0       | MPL-2.0       |
| lightningcss-darwin-arm64                   | 1.33.0       | MPL-2.0       |
| lightningcss-darwin-x64                     | 1.33.0       | MPL-2.0       |
| lightningcss-freebsd-x64                    | 1.33.0       | MPL-2.0       |
| lightningcss-linux-arm-gnueabihf            | 1.33.0       | MPL-2.0       |
| lightningcss-linux-arm64-gnu                | 1.33.0       | MPL-2.0       |
| lightningcss-linux-arm64-musl               | 1.33.0       | MPL-2.0       |
| lightningcss-linux-x64-gnu                  | 1.33.0       | MPL-2.0       |
| lightningcss-linux-x64-musl                 | 1.33.0       | MPL-2.0       |
| lightningcss-win32-arm64-msvc               | 1.33.0       | MPL-2.0       |
| lightningcss-win32-x64-msvc                 | 1.33.0       | MPL-2.0       |
| locate-path                                 | 6.0.0        | MIT           |
| loose-envify                                | 1.4.0        | MIT           |
| lru-cache                                   | 5.1.1        | ISC           |
| magic-string                                | 1.4.5        | MIT           |
| math-intrinsics                             | 1.1.0        | MIT           |
| merge2                                      | 1.4.1        | MIT           |
| micromatch                                  | 4.0.8        | MIT           |
| minimatch                                   | 3.1.5        | ISC           |
| minimatch                                   | 11.0.12      | BlueOak-1.0.0 |
| minimist                                    | 1.2.8        | MIT           |
| napi-postinstall                            | 0.3.8        | MIT           |
| napi-windows-process-start-time             | 0.1.0        | MIT           |
| natural-compare                             | 1.4.0        | MIT           |
| node-exports-info                           | 1.6.2        | MIT           |
| node-releases                               | 2.0.67       | MIT           |
| object-assign                               | 4.1.1        | MIT           |
| object-inspect                              | 1.14.0       | MIT           |
| object-keys                                 | 1.1.1        | MIT           |
| object.assign                               | 4.1.7        | MIT           |
| object.entries                              | 1.1.9        | MIT           |
| object.fromentries                          | 2.0.8        | MIT           |
| object.groupby                              | 1.0.3        | MIT           |
| object.values                               | 1.2.1        | MIT           |
| obug                                        | 3.0.0        | MIT           |
| optionator                                  | 0.9.4        | MIT           |
| own-keys                                    | 1.0.2        | MIT           |
| p-limit                                     | 3.1.0        | MIT           |
| p-locate                                    | 5.0.0        | MIT           |
| path-exists                                 | 4.0.0        | MIT           |
| path-key                                    | 3.1.1        | MIT           |
| path-parse                                  | 1.0.7        | MIT           |
| picomatch                                   | 2.3.2        | MIT           |
| picomatch                                   | 4.0.7        | MIT           |
| picomatch                                   | 4.0.7        | MIT           |
| picomatch                                   | 4.0.7        | MIT           |
| possible-typed-array-names                  | 1.1.0        | MIT           |
| postcss                                     | 8.5.34       | MIT           |
| prelude-ls                                  | 1.2.1        | MIT           |
| prettier                                    | 3.8.1        | MIT           |
| prop-types                                  | 15.8.1       | MIT           |
| punycode                                    | 2.3.1        | MIT           |
| qified                                      | 0.10.1       | MIT           |
| queue-microtask                             | 1.2.3        | MIT           |
| react-is                                    | 16.13.1      | MIT           |
| reflect.getprototypeof                      | 1.0.10       | MIT           |
| regexp.prototype.flags                      | 1.5.4        | MIT           |
| resolve                                     | 2.0.0-next.7 | MIT           |
| resolve-pkg-maps                            | 1.0.0        | MIT           |
| reusify                                     | 1.1.0        | MIT           |
| rolldown                                    | 1.4.0        | MIT           |
| run-parallel                                | 1.2.0        | MIT           |
| safe-array-concat                           | 1.1.4        | MIT           |
| safe-push-apply                             | 1.0.0        | MIT           |
| safe-regex-test                             | 1.1.0        | MIT           |
| semver                                      | 7.8.6        | ISC           |
| semver                                      | 7.8.6        | ISC           |
| semver                                      | 6.3.2        | ISC           |
| set-function-length                         | 1.2.2        | MIT           |
| set-function-name                           | 2.0.2        | MIT           |
| set-proto                                   | 1.0.0        | MIT           |
| shebang-command                             | 2.0.0        | MIT           |
| shebang-regex                               | 3.0.0        | MIT           |
| side-channel                                | 1.1.1        | MIT           |
| side-channel-list                           | 1.0.1        | MIT           |
| side-channel-map                            | 1.0.1        | MIT           |
| side-channel-weakmap                        | 1.0.2        | MIT           |
| stable-hash                                 | 0.0.5        | MIT           |
| std-env                                     | 4.3.0        | MIT           |
| stop-iteration-iterator                     | 1.1.0        | MIT           |
| string.prototype.includes                   | 2.0.1        | MIT           |
| string.prototype.matchall                   | 4.1.0        | MIT           |
| string.prototype.repeat                     | 1.0.0        | MIT           |
| string.prototype.trim                       | 1.2.11       | MIT           |
| string.prototype.trimend                    | 1.0.10       | MIT           |
| string.prototype.trimstart                  | 1.0.8        | MIT           |
| strip-bom                                   | 3.0.0        | MIT           |
| supports-preserve-symlinks-flag             | 1.0.0        | MIT           |
| tinybench                                   | 6.2.5        | MIT           |
| tinyexec                                    | 1.5.1        | MIT           |
| tinyglobby                                  | 0.2.17       | MIT           |
| to-regex-range                              | 5.0.1        | MIT           |
| ts-api-utils                                | 2.5.0        | MIT           |
| tsconfig-paths                              | 3.15.0       | MIT           |
| type-check                                  | 0.4.0        | MIT           |
| typed-array-buffer                          | 1.0.3        | MIT           |
| typed-array-byte-length                     | 1.0.3        | MIT           |
| typed-array-byte-offset                     | 1.0.5        | MIT           |
| typed-array-length                          | 1.0.8        | MIT           |
| typescript                                  | 5.9.3        | Apache-2.0    |
| typescript-eslint                           | 8.75.0       | MIT           |
| unbox-primitive                             | 1.1.0        | MIT           |
| undici-types                                | 7.24.6       | MIT           |
| unrs-resolver                               | 1.13.0       | MIT           |
| update-browserslist-db                      | 1.4.0        | MIT           |
| uri-js                                      | 4.4.1        | BSD-2-Clause  |
| vite                                        | 8.4.2        | MIT           |
| vitest                                      | 5.1.2        | MIT           |
| which                                       | 2.0.2        | ISC           |
| which-boxed-primitive                       | 1.1.1        | MIT           |
| which-builtin-type                          | 1.2.1        | MIT           |
| which-collection                            | 1.0.2        | MIT           |
| which-typed-array                           | 1.1.24       | MIT           |
| why-is-node-running                         | 3.2.1        | MIT           |
| word-wrap                                   | 1.2.5        | MIT           |
| yallist                                     | 3.1.1        | ISC           |
| yocto-queue                                 | 0.1.0        | MIT           |
| zod                                         | 4.6.7        | MIT           |
| zod-validation-error                        | 4.0.2        | MIT           |

</details>

## Third-party material committed in this repository

| File                | Origin                                                                                                  | Licence                         |
| ------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `sources/`          | Byte-identical copies of files from tiwizi-spec, tiwizi-conformance and tiwizi-server at pinned commits | As stated in those repositories |
| `screenshots/*.png` | Screenshots of this portal                                                                              | Project content                 |

The site uses system fonts only; no font, logo or image from a third party is committed.
