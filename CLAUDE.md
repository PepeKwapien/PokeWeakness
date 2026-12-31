# PokeWeakness

An Angular 22 app that shows at a glance how to beat a Pokemon: which types hurt it, its abilities and its stats. All data comes from the owner's own API, [PokemonBasics](https://github.com/PepeKwapien/PokemonBasics), checked out next to this repository in `../PokemonBasics`.

## The harness: read before changing code

`.harness/` is the project's shared knowledge. Read what your task needs before writing code; it overrides general habits.

| File | Read it for |
| --- | --- |
| [project.md](.harness/project.md) | Vision, plans, **priorities when things conflict**, glossary |
| [map.md](.harness/map.md) | Structure, data flow, **the API and how to work with PokemonBasics**, how to run |
| [features.md](.harness/features.md) | What exists and how it behaves; contract index |
| [conventions.md](.harness/conventions.md) | How code is written here, and the decisions already made |
| [quality.md](.harness/quality.md) | Gates (commands), definition of done, known issues |
| [workflow.md](.harness/workflow.md) | Contract → developer → owner review → tester |

## Non-negotiables

- **Never commit, push or switch branches without the owner's permission.**
- **`../PokemonBasics` is read only from here.** Data the API doesn't serve needs a contract there first ([map.md](.harness/map.md#working-with-pokemonbasics)). Never work around it by calling PokeAPI or hard-coding game data.
- The advice must be right: the main games decide. Unknown is shown as unknown, never as "neutral" or "safe".
- No secrets in tracked files: everything in this app reaches the browser.
- New logic gets tests, including failure paths. Never weaken or delete a test to make it pass.
- All gates in `quality.md` pass before handing over; a gate that wasn't run is reported as not run.
- Stay in scope; note other problems as follow-ups.
- When behavior changes, update the matching `.harness` file in the same change.

## Keep output short

- One short line before each step; no narration, no recap of what the tools showed.
- Use the quiet gate commands in `quality.md`; on a failure look only at the failing part.
- Read the section you need of a large file; don't re-read what you just wrote.
- Reports: facts, decisions and evidence (a test name, `file:line`, a one-line excerpt), never pasted logs.

## Commands

- `/new-contract <idea>`: draft a feature contract with the owner.
- `/develop <NNN> [plan only | feedback]`: the developer agent implements, revises or fixes a contract.
- `/test-feature <NNN>`: the tester agent verifies it and gives a verdict.
