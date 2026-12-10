# Engineering evidence — docs

Share of the **507** internal engineering test executions recorded at the accepted source commit (`d174bb5`):

| Suite               | Command / CI job                     | Executions |
| ------------------- | ------------------------------------ | ---------: |
| Unit tests          | `npm run test:unit` (`docs-portal`)  |         17 |
| Browser smoke tests | `npm run test:smoke` (`docs-portal`) |         22 |
| **Total here**      |                                      |     **39** |

The unit tests include the guards that no page tells readers to install an unpublished package from a
registry, that no page makes compliance, audit or production-readiness claims, and that frozen identifiers
are unchanged. The smoke tests run axe-core automated WCAG 2.x A/AA rule checks in Chromium on desktop and
mobile; that is not a WCAG conformance claim.

## Changes made for the split

No test assertion was changed and nothing was replaced by a mock.

- `sources/` and `sources/SOURCES.json` (new): the nine upstream files pages include (tiwizi-spec context,
  schema and specification; four tiwizi-conformance examples; two tiwizi-server deployment files), pinned by
  commit and SHA-256 and verified by `scripts/check-sources.mjs`. `src/lib/content.ts` and
  `scripts/check-links.mjs` read included files from `sources/` instead of the former repository root.
- `src/components/CodeFile.tsx`: refuses files that are not pinned; the caption names the upstream repository
  and path.
- Content: repository names, install steps and source locations updated to the multi-repository layout
  (`installation`, `introduction`, `examples`, `web-verifier`, `reference-server-quickstart`,
  `docker-deployment`, `cli-reference`, `sdk-guide`, `http-api-reference`, `backup-and-recovery`,
  `contexts-and-schemas`, `error-reference`, `protocol-specification`, `governance`, `limitations`,
  `contributing`, `security-and-privacy`, `what-it-is-not`). No protocol content changed.

Limits: synthetic data only; not deployed; no domain configured.
