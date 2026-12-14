# Docket demo

Follow [issue #1](https://github.com/burakdede/docket-demo/issues/1) to see how an invitation changes as a maintainer assigns work and revises the evidence request.

This public sandbox uses a [pinned repository workflow](./.github/workflows/docket.yml). It needs no separate service. The workflow is under test. Please leave the demonstration issue available for the assigned contributor.

To inspect the decision from a local [Docket checkout](https://github.com/burakdede/docket), run the following command after building the CLI and signing in to GitHub CLI.

```sh
node dist/cli.js inspect burakdede/docket-demo#1 --json
```
