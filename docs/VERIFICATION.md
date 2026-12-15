# Verify the exact Enamel Orbit build

Use Node 22 or later, with the declared lockfile and compatible Chromium. Hosted CI currently uses Node 24 and the runner browser.

```sh
npm ci --ignore-scripts
npm test
npm run test:packages
GITHUB_SHA="$(git rev-parse HEAD)" npm run build
CHROME_PATH=/path/to/chromium npm run test:browser
npm audit --audit-level=high
```

| Check | Expected evidence |
| --- | --- |
| Contract and links | Eight correct module/tag/slug/export pairs and working docs links |
| Browser at desktop and 390px | Actual keyboard/tap, effective emitted payload, staged Canvas response and reduced-motion final pose |
| Host example | Local preset/reset is silent while native edits update the JSON preview; example doesn't submit |
| Pack | Nine local offline installs; each leaf registers exactly one, umbrella registers eight |
| Pages | Exact revision marker plus representative live bytes from the built gallery and nested routes |
| Security | Exact CodeQL, redacted secret scan, malware jobs, and native alerts checked independently |
| Stable release | Nine original tarballs, browser ZIP and SHA-256 manifest reviewed without replacing existing archives |

Chromium emulation is not formal accessibility testing or proof of all browsers. If an exact step cannot be run, name it. For generated contact screenshots use the repository QA variable with fictional values and do not replace archived assets. See [Accessibility](../ACCESSIBILITY.md) and [Release](../RELEASE.md).
