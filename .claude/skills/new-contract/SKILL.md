---
name: new-contract
description: Create a new PokeWeakness feature contract in .harness/contracts/ from the template and help the owner fill it in with clarifying questions.
argument-hint: <short description of the feature>
disable-model-invocation: true
---

The owner wants to write a new feature contract: $ARGUMENTS

0. The description is the owner's free-form idea, from one line to several paragraphs. If it is empty, ask them to describe the feature in their own words (what should the player see, and how does it help them win) and wait.
1. Read `.harness/workflow.md`, `project.md`, `map.md`, `features.md`, `conventions.md` (its decisions) and `templates/contract.md`.
2. Pick the next free number from the folders in `.harness/contracts/` (start at `001`) and a short kebab-case slug. Create `.harness/contracts/<NNN>-<slug>/contract.md` from the template.
3. Check whether the API serves the data: `../PokemonBasics/.harness/features.md` and, for exact fields, the DTOs in `../PokemonBasics/PokemonBasics.API` (read only). If something is missing, write under **Depends on** what PokemonBasics must add, with an example response, and whether its database already has it.
4. Draft what the description already tells you, using the glossary terms and real Pokemon as examples.
5. Ask the owner the questions that most change the outcome, in one round with AskUserQuestion (at most 4): game rules, what's out of scope, where it goes on the page, empty and error behavior. Put a recommended option first. Don't ask about implementation details the developer can decide.
6. Fill in the answers. Every acceptance criterion is observable ("Given / When / Then"), includes empty and error cases, and is tied to a requirement. What is still undecided goes under Open questions.
7. Leave `status: draft`, add a row to the contract index in `.harness/features.md`, and show the owner the path with a short summary. Tell them to set `status: ready` and run `/develop <NNN>` when they're happy with it. If it depends on PokemonBasics, give them first a text to paste after `/new-contract` in that project.

Don't write any code, don't change anything in `../PokemonBasics`, and don't commit.
