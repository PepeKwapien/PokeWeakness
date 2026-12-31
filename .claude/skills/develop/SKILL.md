---
name: develop
description: Run the developer agent on a PokeWeakness feature contract - implement it, revise it after owner feedback, or fix tester findings.
argument-hint: <contract number or folder> [plan only | feedback for a revision]
disable-model-invocation: true
---

Arguments: $ARGUMENTS

1. Resolve the contract folder from the first argument: a number (`3` or `003`), a slug, or a path under `.harness/contracts/`. If it doesn't match exactly one folder with a `contract.md`, list the available contracts and stop.
2. If **Depends on** names a PokemonBasics contract, check its status in `../PokemonBasics/.harness/features.md`. If it isn't `done`, tell the owner and stop, unless the mode is plan only.
3. Pick the mode, first match wins:
   - the rest of the arguments say "plan only" → **plan only**;
   - `tester-report.md` has the verdict `FAIL` and there is no other feedback → **fix**;
   - `developer-report.md` has the status `implemented` → **revise**, with the rest of the arguments as the owner's feedback (if there is none, ask what to change);
   - otherwise → **implement** (also after a plan or answered questions; pass on any remaining arguments as the owner's feedback). If the contract's status is `draft`, ask the owner to confirm it's ready first.
4. Launch the Agent tool with `subagent_type: "developer"`. The prompt gives the contract folder, the mode and the owner's feedback **verbatim**. Add no instructions of your own about how to implement.
5. When it returns, relay: status, what the player now sees, blocking questions or risky assumptions, gate results, whether it needs a newer API, and a link to `developer-report.md`. If it is blocked on questions, ask them with AskUserQuestion, write the answers into the contract (the relevant sections, plus a line in Changes), set its status back to `ready`, and offer to run `/develop` again. If it is blocked on missing data, leave it `blocked` and give the owner a text to paste after `/new-contract` in PokemonBasics.

Don't implement or fix anything yourself in this session, and don't commit.
