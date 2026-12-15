# Contributing to Enamel Orbit

Read the [Code of Conduct](CODE_OF_CONDUCT.md), [Architecture](docs/ARCHITECTURE.md) and [Choreography](docs/CHOREOGRAPHY.md). Start in one of the eight leaf directories for an instrument-specific fix. Don't change other original scenes or introduce a shared runtime requirement.

Run the [verification commands](docs/VERIFICATION.md). Reproduce with a native input and a known expected value before examining Canvas. For a motion change inspect initial, middle and settled frames, and check that reduced motion produces the same logical result. For a host case distinguish a programmatic assignment from a user change.

| Change | Evidence to bring |
| --- | --- |
| Input/accessibility | Exact key or touch sequence, reported state and focus |
| Artwork/motion | Authored or properly licensed source, intermediate response and reduced-motion parity |
| Docs/build | Working links and staged URLs |
| Package | Offline import and intended tag registration only |
| Security | Redacted exact-commit evidence; use the private route for vulnerabilities |

Use one file per meaningful commit and continue through dependent changes. Keep stable tags and archives immutable. Normal reports go to [Support](SUPPORT.md); potential vulnerabilities go to [Security](SECURITY.md). Name which tests were not run rather than treating them as passed.
