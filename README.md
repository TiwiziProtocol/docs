# Tiwizi Protocol developer documentation

Open standards and infrastructure for verifiable volunteering and human contributions. ⵜⵉⵡⵉⵣⵉ — Founded in Morocco. Built for the world.

> **Status: v0.1.0-alpha.1 — Public Developer Preview (experimental).** Not suitable for production
> credentials, real personal data, regulated deployments or operational reliance. No independent security
> audit, legal production approval or independent interoperability verification has been completed. Use
> synthetic data and keys only.
>
> **Licence:** Apache-2.0; CC BY 4.0 for original documentation (content/, screenshots/ and repository Markdown) (`LICENSE-CONTENT`). Copyright 2026 Jawad Benhammou. Path-level SPDX identifiers are in `REUSE.toml`;
> third-party material keeps its own licence (`THIRD_PARTY_NOTICES.md`). The licences grant no rights in
> the Tiwizi Protocol names or logos.

**Where this fits.** Shows byte-pinned copies of files from tiwizi-spec, tiwizi-conformance and tiwizi-server (`sources/`); no other repository depends on it. Repository directory: [TiwiziProtocol](https://github.com/TiwiziProtocol).

```bash
npm ci --ignore-scripts
npm run build          # builds the search index, then a static export in out/
npm run serve          # http://127.0.0.1:4173 (static server for out/)
```

Quality gates: `typecheck`, `lint`, `format:check`, `test:unit`, `check:links` (source and built output, including repository file references), `check:external`, `test:smoke` (Playwright Chromium, desktop and mobile, axe WCAG 2.x A/AA) and `screenshots` (writes `screenshots/`).

Content lives in `content/*.mdx` and is listed in `content/manifest.json`. `<CodeFile path="…" />` includes an upstream file at build time and fails the build if it is missing or not pinned. A link written `repo:path` names a pinned upstream file, is shown as a path and is checked to exist.

## Upstream files shown on pages

The specification context and schema, the developer-preview examples and the reference-server quickstart
files that pages display live in other Tiwizi repositories (tiwizi-spec, tiwizi-conformance, tiwizi-server).
`sources/` holds byte-for-byte copies of exactly those files, and `sources/SOURCES.json` records each file's
repository, path, commit and SHA-256. `npm run check:sources` verifies them; never edit them here. The site
build reads nothing outside this repository.

## Known limitations

- Not deployed; build and serve it locally.
- Describes the experimental Developer Preview only; nothing here is operational guidance for real data.

The project-wide list is in [KNOWN_LIMITATIONS.md](https://github.com/TiwiziProtocol/governance/blob/main/KNOWN_LIMITATIONS.md).

## Contributing

Contributions to software are made under the Developer Certificate of Origin 1.1 (`git commit -s`). External
pull requests are not accepted yet, until a Code of Conduct contact is designated and the specification patent
commitment is approved; issues and discussions are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [governance repository](https://github.com/TiwiziProtocol/governance).

## Security

Report vulnerabilities privately through GitHub private vulnerability reporting (the repository's
**Security** tab), never in a public issue. See [`SECURITY.md`](SECURITY.md).

## Licence

Apache-2.0; CC BY 4.0 for original documentation (content/, screenshots/ and repository Markdown) (`LICENSE-CONTENT`). Copyright 2026 Jawad Benhammou. See [`LICENSE`](LICENSE), [`LICENSE-CONTENT`](LICENSE-CONTENT), [`NOTICE`](NOTICE)
and [`REUSE.toml`](REUSE.toml) for path-level SPDX identifiers. Third-party material keeps its own licence:
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). Names and logos are covered by the
[trademark policy](https://github.com/TiwiziProtocol/governance/blob/main/policies/TRADEMARK_POLICY.md), not by these licences.
