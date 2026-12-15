# Release and verification

Verify source contracts, exact main tests, live Pages/version, isolated package installs, security/Dependabot alerts and empty issue/PR queues before dispatching **Release verified Enamel Orbit UI** with the exact commit and the reviewed-alert confirmation.

The workflow makes absolute npm tarball paths, assembles the browser ZIP, records checksums, inspects the real GitHub registry with authentication, and verifies an install into a fresh cache. It writes a new exact tag ref only; existing package bytes and GitHub releases are never replaced. GitHub release downloads are independently checked after upload.

If GitHub Packages already contains an exact matching version, a retry accepts those bytes. If package publication succeeds but GitHub release creation fails after a tag was made, inspect and recover that exact state explicitly; never overwrite or move the tag. Registry publication is not a reversible transaction. Public npm is separate and not handled by this workflow.


## Boundaries for maintenance

The v1.0.0 archives and published registry versions are preserved. Confirm the source/tag, archive digests and exact verified registry workflow independently. Require CI, Pages, CodeQL, history secret scan and fresh malware scan against one candidate, plus native code/secret/Dependabot/malware alert review. The workflow now checks only main remains and all four exact hosted workflows passed before authorization can be exercised. No further authorization is implied by a maintenance build.

If a previously tagged archive differs from a newly packed main build, compare against its own recorded SHA and do not republish an existing version. Use [Verification](docs/VERIFICATION.md) for live and local reports.
