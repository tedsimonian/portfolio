# Portfolio

## Agent skills

### Issue tracker

Issues live as GitHub issues in `tedsimonian/portfolio`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles use their default label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and one `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Claim ceiling

Ted's LinkedIn bounds every published claim about the LottieFiles role.
The approved metrics and the do-not-use list are `.wayfinder/assets/design-decisions.md` §10; read it before writing any copy about that role.
`.wayfinder/assets/lottiefiles-retrospective.md` is far richer than what may be published and is context only, never a source to quote.
Ted's phone number appears nowhere, not on the site and not in the résumé (§21).

## Site content

All site copy lives in `src/content/`, never inside a component.
Start at `src/content/claims.ts`, which encodes the ceiling as types: the approved metric table is closed, and prose references it rather than containing numbers.
`pnpm check:content` verifies the module against the vault it was decoded from.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
