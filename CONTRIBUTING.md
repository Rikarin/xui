# Contributing

Bugs and ideas are welcome in [issues](https://github.com/Rikarin/xui/issues). For a change of any
size, open an issue first so the API can be agreed before the code exists.

This file covers how the workspace is kept up to date and how a version reaches npm. For day-to-day
commands see [Development](README.md#development) in the README.

## Setup

| Tool | Version                                                     |
| ---- | ----------------------------------------------------------- |
| Node | 26 (`.node-version`, `engines.node`)                        |
| pnpm | 12, pinned by `packageManager` - pnpm switches to it itself |

```bash
pnpm install    # also points git at .githooks through the `prepare` script
```

The hooks in `.githooks`:

- **pre-commit** formats the uncommitted files and then runs `git add -u`, so it stages _every_
  modified tracked file, not only the ones you staged. To split work into several commits, commit
  with `--no-verify` and run `pnpm format` yourself.
- **commit-msg** runs commitlint (see [Commit messages](#commit-messages)).
- **pre-push** runs `nx format:check`.

## Commit messages

Commits are [Conventional Commits](https://www.conventionalcommits.org), and they are the release
input: the type decides whether a push to `master` publishes anything and how the version moves.

| Type                                      | Effect on release |
| ----------------------------------------- | ----------------- |
| `feat`                                    | minor             |
| `fix`, `perf`, `revert`                   | patch             |
| `!` or a `BREAKING CHANGE:` footer        | major             |
| `chore`, `docs`, `refactor`, `test`, `ci` | nothing           |

Scopes are optional, but when given must come from `scope-enum` in
[`commitlint.config.mjs`](commitlint.config.mjs): any directory under `libs/ui`, `libs` or `apps`
(`button`, `core`, `mcp`, `ui-storybook`...), plus `storybook`, `repo`, `release`, `docs`, `deps`
and `ci`. Body lines are capped at 100 characters.

## Syncing package metadata: `update-projects`

```bash
pnpm update-projects            # nx g @xui/tools:update-projects
pnpm update-projects --dry-run  # list what would change
```

Every published package carries its own `package.json`, `README.md` and `LICENSE`, and the
component packages are meant to be identical to the workspace root in what they say about the
library. The generator walks every `package.json` under `libs/` and:

- copies `author`, `description`, `maintainers`, `keywords`, `repository`, `bugs`, `homepage` and
  `license` from the root `package.json`;
- overwrites the package's `README.md` with the root `README.md`;
- copies the root `LICENSE`.

**Run it whenever you change the root `README.md`, `LICENSE` or one of those `package.json`
fields**, and commit the result with the change. Nothing in CI catches a package that has drifted -
it is simply published with the stale text.

It does **not** touch versions or dependencies: versions belong to the release, and peer ranges are
maintained by hand (see [Updating dependencies](#updating-dependencies)).

A package that documents something of its own opts out with

```json
"xui": { "syncFromRoot": false }
```

in its `package.json`. `@xui/mcp` and `@xui/tools` do. They keep their own README and metadata, but
still receive the `LICENSE` - Apache 2.0 requires the licence to travel with every redistribution.

An empty run prints no `UPDATE` lines, which means nothing had drifted. On Node 26 it also prints
`Failed to load the ES module ... generator.ts`: Node tries to load the TypeScript file natively
first, fails, and Nx falls back to its own loader. The warning is harmless.

## Updating dependencies

### Dependabot

[`.github/dependabot.yml`](.github/dependabot.yml) opens **one grouped pull request a week**
(Wednesday, 06:00 Prague) covering every package in the workspace, titled
`chore(deps): bump the dependencies group ...`. It keeps exact pins exact. TypeScript majors are
ignored until Angular's `@angular/compiler-cli` accepts them - drop that entry when it does.

When its CI fails, check out the branch, fix it there and push:

```bash
gh pr checkout <number>
pnpm install
```

Once you push to a Dependabot branch, Dependabot stops rebasing that pull request - fine, as long as
it is merged rather than left open.

### Taking everything to latest

Dependabot stays within what it is configured for. To go further:

```bash
pnpm up -r --latest                                # everything
pnpm up -r --latest '!typescript' '!storybook'     # ... or leave some out
pnpm outdated -r                                   # what is left
```

Things that need a hand afterwards:

- **Exact pins.** `pnpm up --latest` can rewrite an exact version (`8.74.0`) as a range
  (`^8.74.0`). The toolchain - Angular, Nx, Storybook, `@typescript-eslint/*` - is pinned exactly on
  purpose; put the exact version back.
- **`libs/tools/package.json`** pins `@nx/angular` and `@nx/devkit` itself. They must equal the root
  `nx` version or `tools:lint` fails (`@nx/dependency-checks`).
- **`pnpm-workspace.yaml` overrides.** The `@typescript-eslint/*` override shadows the root pin, so
  editing the pin alone changes nothing - move the override floor with it.
- **Storybook majors** ship automigrations:
  `pnpm exec storybook automigrate --yes --config-dir apps/ui-storybook/.storybook`. Read the
  `automigrations-summary.md` it leaves behind, finish those items by hand, and delete the file.
- **Peer ranges of published packages** (`"@angular/core": "22"`, `"@ng-icons/core": "36"`...) cover
  a whole major, so they only change when a runtime dependency moves to a new major - in which case
  every `libs/**/package.json` that lists it needs the new range.
- **Node or pnpm.** Node lives in `.node-version` (CI reads it) and `engines.node`; pnpm in
  `packageManager` (`pnpm/action-setup` reads it).

pnpm 11 and later refuse versions published in the last 24 hours (`minimumReleaseAge`), which also
fails a same-day "update everything" on lockfile entries. This workspace sets it to `0` in
`pnpm-workspace.yaml`. If an install ever fails with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`, pnpm
also writes a `minimumReleaseAgeExclude` list into that file - delete it.

Packages allowed to run install scripts are listed under `allowBuilds` in `pnpm-workspace.yaml`. A
new one that needs its script shows up as `ERR_PNPM_IGNORED_BUILDS`; add it there.

### Verifying

Run what CI runs, without the cache, before pushing:

```bash
pnpm exec nx format:check
pnpm exec nx run-many -t lint test build build-storybook --parallel=3 --skip-nx-cache
```

## Publishing

The full reference is [docs/releasing.md](docs/releasing.md). In short:

- **Every publishable package shares one version**: `@xui/core`, the `@xui/<component>` packages,
  `@xui/tools` and `@xui/mcp`. `libs/testing`, the documentation site and Storybook are not
  published.
- **A push to `master` is the release.** [`release.yml`](.github/workflows/release.yml) looks for a
  `feat`, `fix`, `perf`, `revert` or breaking commit since the last stable `v*` tag; with none it
  stops. Otherwise it lints and tests, runs `nx release` (build, version, changelog, commit
  `chore(release): publish <version> [skip ci]`, tag, GitHub Release) and publishes to npm with
  provenance.
- **A dependency update alone ships nothing**, because it is a `chore(deps)` commit. If consumers
  need a release built against the new versions, land it with a `fix` commit or release by hand.
- **Dist-tags:** stable versions go to `latest`, prereleases (`-alpha.N`) to `next`. A prerelease is
  only ever cut by hand: **Actions → Release → Run workflow** with a `specifier` such as
  `prepatch`. The same dialog has a `dryRun` toggle.
- **Authentication is npm trusted publishing** - no token. Each package trusts the file
  `.github/workflows/release.yml` by name, so renaming it, or publishing from another workflow,
  breaks every package at once. A brand-new package has to be published once by hand and then
  trusted with `npm trust github @xui/<name> --repo Rikarin/xui --file release.yml --allow-publish`.

To preview a release locally:

```bash
pnpm release:dry-run            # versions, changelog and tag, without writing anything
pnpm local-registry             # verdaccio on :4873, then:
pnpm exec nx release publish --registry http://localhost:4873 --tag next
```

`pnpm release` (without `:dry-run`) **pushes** a commit and a tag, which the Release workflow then
publishes - use it only when the automatic path cannot.
