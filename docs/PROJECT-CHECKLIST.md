# Project maintenance checklist

Scope: eight existing components, procedural art, static docs and released packages. Both file lists are mapped to actual Enamel Orbit needs: shared aliases use canonical files. Do not add unsupported services, historical notices, or a public npm publish merely to fill a checklist.

| Gate | Evidence |
| --- | --- |
| Readable repo entry | [README](../README.md), original hero/contact study, [Quickstart](../QUICKSTART.md), [docs index](README.md) |
| Maintainable integration | [API](API.md), [Architecture](ARCHITECTURE.md), [Choreography](CHOREOGRAPHY.md), [example](../examples/studio-recipe/index.html) |
| Community, assets, privacy | [MIT](../LICENSE), [Notice](../NOTICE.md), [Code of Conduct](../CODE_OF_CONDUCT.md), [Contributing](../CONTRIBUTING.md), [Support](../SUPPORT.md), GitHub forms |
| Isolated components and checks | [Verification](VERIFICATION.md), offline archives, desktop/touch/reduced motion |
| Hosted and security | Exact Pages and CI, CodeQL, secrets and malware, native Dependabot/security alerts, branch and open work queues |
| Immutable release | Current tag and original archive digests checked, no new publish implied |

Close only against current evidence. Preserve unique work before requiring a single main branch. A green Pages result cannot establish GitHub Packages availability; verify each channel separately.
