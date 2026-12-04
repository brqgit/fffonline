# Contributing

Open an issue for a gameplay bug or proposed behavior change. Include the game mode, browser, reproduction steps and expected behavior. For multiplayer changes, describe what both players see. Report security issues privately as described in [Security](SECURITY.md).

1. Create a branch from the default branch and install dependencies with `npm ci`.
2. Keep each pull request focused. Include a regression test when changing behavior and run `npm test -- --runInBand`.
3. Describe what you verified and list any checks you could not run. For visual changes, include before-and-after captures and the viewport size.
4. For imported code or media, provide the source, creator, license or permission, and attribution requirements. Keep the relevant notices with the files. See [Rights and provenance](docs/rights-and-provenance.md).

Disclose meaningful AI assistance in the pull request and review and test the result yourself. The project-wide licensing review is in progress. Discuss code or asset contributions with the maintainer before posting a substantial patch so distribution terms can be agreed up front.
