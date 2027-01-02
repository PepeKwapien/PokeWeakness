# Tester report: 003 Show the evolution family

**Verdict:** PASS WITH NOTES
**Date:** 2027-01-02
**Diff reviewed:** `d7b083d..working tree`, 15 source and spec files, 4 harness files

## Summary

All 16 criteria are met and nothing regressed. It was checked with the owner's **running API and its real data**, which the developer couldn't do: all 990 pages with a family show the right members, order, arrows and marking, at 360 and 1280 px. One low finding: on a phone, keyboard and screen reader reach "Evolution" earlier than it is shown.

## Quality gates (run by the tester)

| Gate | Result |
| --- | --- |
| Build | pass: 0 errors, 0 warnings, initial bundle 388.01 kB (baseline 388) |
| Tests | pass: 202 passed, 0 failed (baseline 202) |
| Formatting | pass: all changed and new files in `src` |
| Docker build | not run: no environment, package or Docker file changed |
| Seen in the browser | yes, `ng serve` with the real API: headless Edge (all 990 pages), headless Firefox (the six families of AC14) |

## Acceptance criteria

"Sweep": every page with a family opened in Edge, compared with the API's answer. 0 problems in members, order, current member, order of the headings, overlaps, cut off names and sideways scrolling.

| AC | Result | Evidence |
| --- | --- | --- |
| AC1 | ✅ met | Browser: Magikarp, arrow, Gyarados (current) |
| AC2 | ✅ met | Browser by touch: `/Magikarp`, same family, Magikarp current; Back and Forward too. `app.routes.spec.ts` "opens the chosen member at its own address…" |
| AC3 | ✅ met | Sweep; "shows image and name of every member, with an arrow from each to the next" |
| AC4 | ✅ met | Sweep for Eevee and Sylveon; screenshots; "gives every branch of Eevee a row…" |
| AC5, AC6 | ✅ met | Sweep; "shows what the branches have in common once…". The API's answer for Silcoon equals the contract's |
| AC7 | ✅ met | Sweep, screenshot; "shows branches of different lengths…" |
| AC8 | ✅ met | Sweep; the API sends Meowth → Persian and Meowth Galar → Perrserker |
| AC9 | ✅ met | Browser: no member marked on Charizard Mega X; choosing Charizard opens it as the current one |
| AC10 | ✅ met | Browser, 360 and 1280 px: no section and no word "Evolution" on Rotom Wash and Pikachu Libre, and the usual 28 and 32 px between all sections. "Where they did before": traced in the diff, which changes nothing but a class name without a family; not compared with an old build |
| AC11, AC12 | ✅ met | Sweep: order of the headings by position, on all 990 pages |
| AC13 | ✅ met | Broken image, in the browser: Pokeball and name, and the link opens. Missing image: "shows a Pokeball for a missing and for a broken image…"; no member has `image: null` in the real data |
| AC14 | ✅ met | Sweep at 360, 599, 900, 920 and 1280 px, also with a 15 px scrollbar taken from the width; the six families also in Firefox |
| AC15 | ✅ met | Keyboard: Silcoon's family in order, 3 px outline, Enter opens. Accessibility tree: "navigation: Evolution", links by name, "Applin evolves into" before each. `aria-current` by DOM. **A real screen reader wasn't used** |
| AC16 | ✅ met | Browser with held and failed requests: loading, 500 and "Try again", 404 to `/missingno`, Back to Gyarados |

## Findings

### F1 (low): on a phone, Tab and screen readers reach "Evolution" before the abilities, although it is shown last
- **Where:** `src/app/components/pokemon-page/pokemon-page.component.scss:28` (`order: 2`), with the section third in `pokemon-page.component.html`.
- **What happens:** the order of the DOM is that of the wide screen; on a phone only CSS moves the section down. The developer reported it for the keyboard. Swiping through the page with a phone's screen reader follows the DOM as well.
- **Reproduce:** Silcoon at 360 px, press Tab: after the search the focus is on Wurmple at the bottom of the page, then goes back up to "Normal damage". Expected: the order on the screen.
- **Suggested fix:** none needed for this contract, AC15 only asks for the order within the family. Later: place the section in the DOM according to the width.

## Test coverage

Everything `quality.md` requires is covered: the limit of four rows, no family, the mega, missing and broken image, 500 and 404. No test was added. No existing test was changed, apart from imports. The order on a phone is CSS and can't be tested in jsdom.

## Checklist

- [x] Advice: unchanged by this contract; the families match the real data
- [x] Interface matches `EvolutionFamilyDto` and `PokemonGeneralDto` (`image` and `evolutionFamily` can be null); `../PokemonBasics` is unchanged
- [x] No game data hard-coded (examples are only in `testing/`), no other requests
- [x] Existing links work
- [x] No `innerHTML`
- [x] No secrets
- [x] 360 px, keyboard, not color alone (border and `aria-current`)

## Harness docs

`features.md`, `map.md`, `project.md` and `quality.md` are accurate.

## Notes and follow-ups

- The real data gives the contract's numbers: 1,351 Pokemon, 990 with the section, 362 families, 889 members, 36 that branch. All members exist in the API.
- With a desktop scrollbar in a 360 px window, Charizard's arrows shrink to 12 px, the tip alone. On a phone they are 19 px.
- Back opens the page at the top, not at the family. That is the app's setting for all pages (`app.config.ts:10`).
- Deploy the API with its contract 006 first; with an older one the section is missing without a message.
- Only the owner can check: a real phone, Safari, a screen reader, and whether the size of Eevee's family is right.
