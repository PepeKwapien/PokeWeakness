# Workflow

Work is driven by **contracts**. The owner describes the expected feature, the developer agent implements it against the acceptance criteria, and the tester agent verifies it independently. It is the same flow as in PokemonBasics and Encore, so one habit works in all of them.

## Hard rules

They apply to every agent and to the main session.

1. **Never commit without the owner's permission.** The same goes for pushing, creating or switching branches, and rewriting history. Permission covers the commit it was given for, not later ones.
2. **Never change `../PokemonBasics` from here**, and never run its crawler or touch a database.
3. **Never deploy or publish an image.**
4. **Never put a secret in a file git tracks.**

## Roles

| Role | Who | Owns |
| --- | --- | --- |
| Owner | the human | Vision, contracts, decisions, manual review, git, deployment |
| Developer | [`developer` agent](../.claude/agents/developer.md) | Implementing a contract with tests and docs, and arguing the approach |
| Tester | [`tester` agent](../.claude/agents/tester.md) | Checking independently that the contract is met and nothing regressed |

## Files per contract

```
.harness/contracts/<NNN>-<slug>/
    contract.md            the owner's, from templates/contract.md
    developer-report.md    the developer's, from templates/developer-report.md
    tester-report.md       the tester's, from templates/tester-report.md
```

`<NNN>` is the next free three-digit number in this repository, `<slug>` is short kebab-case (`001-ability-warnings`). The contract is the source of truth: a change of scope is written into its **Changes** section, so the tester checks what was actually agreed.

Status: `draft` → `ready` → `in-development` → `in-review` → `in-testing` → `done`. Also `blocked` (waiting for the owner's answers, or for a PokemonBasics contract).

## When a contract isn't needed

This is a small project: fixes (a broken test, a known issue with an obvious solution, a text, a color) are done directly when the owner asks. The hard rules, the gates and the harness updates still apply. A contract is for new behavior, for new data from the API, and for anything where the owner's intent could be misread.

## Steps

### 1. Contract (owner): `/new-contract <idea>`
Creates the folder from the template and fills it in by asking questions. The owner sets `status: ready`. Good acceptance criteria can be checked without guessing: "Given Rotom Wash, when its page opens, then Ground is marked as blocked by Levitate".

**If the API doesn't serve the data**, the contract names what is missing under **Depends on**. The owner runs `/new-contract` in PokemonBasics for it, and that contract is finished first ([map.md](map.md#working-with-pokemonbasics)).

### 2. Development (developer): `/develop <NNN>`
1. Checks the contract against the harness, the code and the API. A contradiction, missing data or a missing rule that would change what the player is told is a **blocking question**: it stops before writing code. Smaller gaps get a default, recorded as an **assumption**.
2. Plans, implements with tests, runs all gates, updates the harness.
3. Writes `developer-report.md` and sets `status: in-review`.

`/develop <NNN> plan only` agrees on the approach before any code is written. Useful for the new UI.

### 3. Review (owner)
Read the summary, decisions and assumptions, and follow **How to verify manually**; the look is the owner's call. For changes: `/develop <NNN> <feedback>`.

### 4. Testing (tester): `/test-feature <NNN>`
Runs all gates again, checks every acceptance criterion with evidence, reviews the diff, fills gaps in the tests (test files only) and writes `tester-report.md`:

- `PASS`: status `done`.
- `PASS WITH NOTES`: only minor notes; status `done`.
- `FAIL`: a criterion is unmet, a gate fails, or there is a high or medium finding; status `in-development`. Run `/develop <NNN>` to fix it, then test again.

### 5. Merge (owner)
Commit the change together with its contract folder. When it depends on a new API version, deploy the API first.

## Keeping the harness alive

- Something non-obvious an agent learns goes into the matching file in the same change.
- A correction from the owner that should always apply goes into [conventions.md](conventions.md), not only into the chat.
- What the API does belongs in PokemonBasics' harness. Link to it, don't copy it.
- Keep files short and current; delete what no longer applies.
