# Developer report: 003 Show the evolution family

**Status:** implemented
**Date:** 2027-01-02
**Needs:** newer PokemonBasics API: **yes, with its contract 006** (done and committed there) · new package: no

## Summary

A Pokemon with an evolution has a section "Evolution": one white card with the whole family, an arrow from each Pokemon to the next, and a row for each branch. Every member is a link to its own page, and the open one is yellow with a thick dark border, as in "Forms". On a phone the section is the last one, on a wide screen it stands between "Forms" and the abilities. Pokemon without a family look exactly as before.

It was checked in Edge with a **simulated API** built from PokeAPI's crawled answers, not with the real API: agents may not connect to the database.

## Questions for the owner

None.

## Requirement traceability

`E` is `src/app/components/evolution-section`, `M` is `src/app/components/evolution-member`. Tests without a file are in `evolution-section.component.spec.ts`. "Browser" is described under [Quality gates](#quality-gates).

| Req | Implemented in | Covered by tests |
| --- | --- | --- |
| R1 | `E`, `M` (html) | "shows image and name of every member, with an arrow from each to the next" |
| R2 | `M` (html, `.arrow`) | the same, and "shows branches of different lengths, with room for the longest" |
| R3 | `M` (shows itself again for each branch) | "gives every branch of Eevee a row with an arrow…", "shows what the branches have in common once, wherever the family branches" |
| R4 | `M` (`routerLink`), the existing loading of the page | "links to the address of each member, special characters included"; `app.routes.spec.ts`, "going through an evolution family" (4 tests) |
| R5 | `M` (`aria-current`, border) | "marks only the member whose page is open", "marks no member on the page of a mega" |
| R6 | `pokemon-page.component.html` | `pokemon-page.component.spec.ts`: "has no section and no heading for the evolution when there is none" |
| R7 | `pokemon-page.component.html`, `.scss` (`order`) | same file: "shows the evolution after the forms and before the abilities…", "starts the right column with the evolution when there are no forms"; the order on a phone only in the browser |
| R8 | `PokemonImage`, reused | "shows a Pokeball for a missing and for a broken image, and keeps name and link" |
| R9 | `E`, `M` (scss) | browser: all 990 pages |

| AC | Evidence |
| --- | --- |
| AC1, AC2, AC16 | `app.routes.spec.ts` with the real routes; also in the browser, AC2 by touch |
| AC3–AC7 | Tests above; names, order and current member also in the browser on all 990 pages |
| AC8 | Browser: both families of Meowth |
| AC9 | `app.routes.spec.ts`: "opens the Pokemon a mega changes from, which is then the current one" |
| AC10 | Tests; browser: every section of Rotom Wash and Pikachu Libre at the same position as in a build of the last commit, at 360 and 1280 px |
| AC11, AC12 | Tests for the wide order; browser for both, by the position of the headings |
| AC13 | Test; also in the browser |
| AC14 | Browser at 360, 920 and 1280 px, not only the six families but all: see below |
| AC15 | Browser: Tab through Charizard's and Silcoon's family in order, each with an outline, Enter opens. The accessibility tree has "navigation: Evolution", the links by name, and "Applin evolves into" before each next member; `aria-current` by test. No real screen reader |

## Decisions and rationale

### A component that shows itself again for each branch
- **Chosen:** `evolution-section` (heading, card, sizes) and `evolution-member` (a link, and a nested list with the members it evolves into).
- **Alternatives considered:** one component with a recursive `ng-template`; turning the tree into a table of rows first.
- **Why:** it follows the shape of the answer, so any number of stages and branches works, and the nested lists also tell a screen reader what belongs where. Strict templates can't check the types in an `ng-template`.

### Shared columns (CSS subgrid)
- **Chosen:** one grid for the family; all branches use its columns.
- **Why:** the same stage is always below each other, also with branches of different lengths (Applin), and a column is exactly as wide as its longest word. No names have to be measured in code.
- **Trade-offs:** needs a browser from mid-2024 on (`subgrid`, and `round()` for the sizes).

### Sizes
- **Chosen:** sprite 96 px and name 16 px as on the canvas wherever they fit. Otherwise the sprite shrinks in steps of 16 px down to 48, the name to 13 px and the arrow as needed.
  - 360 px: two stages in full size; three stages with 64 px sprites.
  - 1280 px: everything in full size, except Eevee.
- **More than four rows** (only Eevee): always 48 px. The section is then 674 px high instead of about 1,100.
- **Trade-offs:** the arrows of Charizard's family are short at 360 px (19 px), because its three names are the widest in a row.

### The first row continues the line, further branches go below it
- **Chosen:** as in the sketch of the contract. Eevee stands at the top, not in the middle of its eight rows.

### "Eevee evolves into" as hidden text before each member
- **Why:** AC15 says the arrows aren't enough. In front of every branch it is clear without counting list levels.

### At most 480 px wide
- **Chosen:** on a screen between about 530 and 900 px, where the page is one wide column, the family stands in the middle of the card instead of at its edges. Eevee's smaller one stops at 300 px.
- **Why:** with 600 px between two Pokemon the arrow no longer connects them. It differs from "spread over the width" only there and for Eevee.

## Assumptions

- The open member is a link like the others; choosing it does nothing (as in "Forms").
- R9 starts at 360 px. At 320 px the widest three-stage families (26 of the 990 pages) stick out into the padding of the card.

## Changes

- **New:** `components/evolution-section/` (with spec), `components/evolution-member/`, `interfaces/evolution-member.interface.ts`.
- **Changed:** `pokemon-page` (one section, its order; the class `last` is now `stats`, because the stats are no longer last), `pokemonGeneralInformation.interface.ts` (`evolutionFamily`), `testing/pokemon-examples.ts` (families, Magikarp), two spec files.
- No change in services, routes or packages.

## Tests

19 new, 202 in total; no existing test was changed or weakened. The example of Silcoon is the answer in the contract. Six parts were broken on purpose (the limit of four rows, counting rows and stages, the current member, the hidden text, the condition for `null`), and each made at least one test fail.

`evolution-member` has no spec of its own: the spec of the section tests both together.

## Quality gates

| Gate | Result |
| --- | --- |
| Build | 0 errors, 0 warnings, initial bundle 388 kB (baseline 388) |
| Tests | 202 passed, 0 failed |
| Formatting | all changed files match |
| Docker build | not required; the browser check used this build, without errors or warnings |
| Seen in the browser | headless Edge. **All 990 pages with a family, at 360, 920 and 1280 px** (900 and 599 px too): every member inside the card, at least 8 px apart, no name cut off or overlapping, no sideways scrolling, right order, right current member. Touch, keyboard, Back, loading, 500 with "Try again", 404, missing and broken image. No script errors |
| Not seen | the real API, a real phone, Firefox and Safari, a screen reader |

The simulated families were checked against the contract's numbers: 362 families, 889 members, 990 Pokemon, and the same rows and stages.

## How to verify manually

Start the API (with contract 006) and `npm start`, then open `http://localhost:4200`. For a phone: the browser's device mode at 360 × 740.

1. **Gyarados:** "Evolution" shows Magikarp → Gyarados, Gyarados is yellow (AC1). Tap Magikarp: its page, the same family, Magikarp yellow. Back (AC2).
2. **Charizard** at 360 px: "Evolution" is the last section. At 1280 px: right column, between "Forms" and the abilities (AC11). In "Forms" choose Mega X: no member is yellow (AC9).
3. **Eevee** at both widths: eight rows, from Vaporeon to Sylveon (AC4). See whether you like the size.
4. **Silcoon**, **Raichu**, **Applin:** the branches as in the contract (AC5–AC7).
5. **Meowth** and **Meowth Galar:** Persian for the first, Perrserker for the second (AC8).
6. **Rotom Wash**, **Pikachu Libre:** no "Evolution" (AC10). **Magikarp** at 1280 px: it is the first section on the right (AC12).
7. **Dudunsparce Three Segment**, **Crabominable** at 360 px: full names (AC14).
8. **Silcoon** with the keyboard: Tab through the members, Enter opens one (AC15).
9. **Gyarados**, then stop the API and tap Magikarp: error screen. Start the API, "Try again" (AC16).

## Harness updates

- `features.md`: the section, the order of the page, the contract index. `project.md`: the plan "Show evolutions" became "Show how a Pokemon evolves". `map.md`: a member also only navigates. `quality.md`: 202 tests.

## Risks and follow-ups

- **Deploy the API first.** With an older API the page works, but without "Evolution".
- **Tab order on a phone:** with a keyboard, Tab reaches the family after "Forms", although it is shown last. The two places of R7 need two orders, and the template follows the wide screen, where keyboards are common. The CSS property for this (`reading-flow`) didn't help with the page's current structure.
- On the page of Aegislash Blade or Darmanitan Galar Zen nothing says that the Pokemon does evolve. The contract accepts this gap.

## Revisions
