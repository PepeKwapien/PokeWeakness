# Developer report: 002 Switch between alternate forms

**Status:** implemented
**Date:** 2027-01-01
**Needs:** newer PokemonBasics API: **yes, with its contract 005** · new package: no

## Summary

A Pokemon with forms has a section "Forms": cards with sprite and full name, in the API's order. On a phone it stands between "Attack with" and the abilities, on a wide screen at the top of the right column. The open form is yellow with a thick dark border. One tap opens another form at its own address, with its own weaknesses, abilities and stats, and Back returns to the one before. Pokemon without other forms, such as Spiritomb, look as before.

The place, the heading and the cards follow your canvas. "Attack with" comes directly after the header again, so that place is free for the later recommendation. The cards are wider than on the canvas on a phone; see the first decision.

It was checked in Edge with a **simulated API** fed with the crawled answers, not with the real API.

## Questions for the owner

None.

## Requirement traceability

`F` is `src/app/components/alternate-forms-section`. "Browser" is described under [Quality gates](#quality-gates).

| Req | Implemented in | Covered by tests |
| --- | --- | --- |
| R1 | `F` (html), `pokemon-page.component.html` | "shows image and name of every form, in the order of the API", "shows the forms after the attack and before the abilities, with the open one marked" |
| R2 | `F` (`aria-current`, border) | "marks only the form whose page is open", "marks the open form by the name in the answer, however the address is written" |
| R3 | `F` (`routerLink`), the existing loading of the page | "links to the address of each form, special characters included", and in `app.routes.spec.ts` "shows everything about the chosen form at its own address", "shows the error screen at the address of a form…", "opens the not found page for a form that does not exist…" |
| R4 | `routerLink` | "goes through the forms one by one with Back and Forward" |
| R5 | `F` (`scrollToMiddle`, `onFocus`, scss) | "scrolls the open form to the middle, also when another one opens", "scrolls to a form focused with the keyboard, but stays still under the mouse"; browser: cut-off card |
| R6 | `pokemon-page.component.html` | "has no section and no heading for the forms when there are none" |
| R7 | `PokemonImage`, reused | "shows a Pokeball for a missing and for a broken image, and keeps name and link" |
| R8 | `pokemon-page.component.html` | "shows the forms after the attack…" (`main` follows the header); browser |

| AC | Evidence |
| --- | --- |
| AC1, AC2, AC3, AC11 | Tests above; AC2, AC3 and AC11 also in the browser |
| AC4, AC5, AC6 | Browser: Charizard Mega Y, Spiritomb, and Pikachu Libre, then Pikachu chosen there (its strip has no Pikachu Libre). AC5 also by a test |
| AC7 | Test; broken image also in the browser |
| AC8 | Browser: Rotom Wash at 248–344 of 360 px, the page doesn't scroll sideways |
| AC9 | Browser: both tiles end at 492 px, as before this contract |
| AC13 | Browser, by the position of the sections at 360 and 1280 px; no sideways scrolling |
| AC10 | Browser: Tab and Shift+Tab through all six Rotom forms, each fully visible with an outline, Enter opens; the accessibility tree has "navigation: Forms" (named by the heading), a list and named links; `aria-current` by test. No real screen reader |
| AC12 | Browser: all 533 pages with a strip, at 360, 920 and 1280 px: every name inside its card |

## Decisions and rationale

### Where the cards differ from the canvas
| | Canvas | Here | Why |
| --- | --- | --- | --- |
| Width on a phone | 82 px | 96 px at 360 px, up to about 132 px on wider phones | Full names, and the cut-off card below |
| Width on a wide screen | 104 px | 104 px with up to four forms; 96 px with five or six; 91 to 130 px while the window is narrower than 1220 px | The cut-off card |
| Height | at least 100 px | the same, more for names of two to four lines | AC12 |
| Padding of the current card | 4 / 8 px | 2 / 6 px | The thicker border takes its room from the padding, so nothing shifts |

### The width of a card follows the room
- **Chosen:** 3.3, 4.3 or 5.3 cards fit, depending on the width of the screen.
- **Alternatives considered:** always 82 and 104 px; a fade or arrows at the edge.
- **Why:** R5 wants a cut-off card as a sign that there is more. With the fixed widths, a 375 px phone and the full right column both show exactly four whole cards, so Rotom's other two would go unnoticed. Now about a third of the next card shows at every width where the strip scrolls (8 species, 320 to 1400 px).

### The section is the first part of the right column's group
- **Chosen:** one more section in `pokemon-page.component.html`, named `alternate-forms-section` like the others.
- **Why:** the page already turns that group into single sections on a phone, so both orders of AC13 need no new layout. The later recommendation and "Watch out for" can be added the same way.

### The strip scrolls itself, without `scrollIntoView`
- **Why:** `scrollIntoView` can also scroll the page, away from the header and the advice.

### A card focused with the keyboard is moved into view
- **Why:** the browser leaves a partly visible link where it is. With Tab, Rotom Heat had the focus with two thirds of it off the screen. It happens only for the keyboard; with a mouse the card would move away while it is being clicked.

### The current form is found by the name in the answer, not in the address
- **Why:** `/charizard` opens Charizard too, and must mark it.

## Assumptions

- The open form is a link like the others. Choosing it does nothing, unless the address is written differently (`/charizard`): then the page loads once more.
- After choosing a form with the keyboard, the focus isn't put back on the strip, because the loading screen replaces the page. The contract asks for the normal loading screen.

## Changes

- **New:** `components/alternate-forms-section/` (ts, html, scss, spec), `interfaces/pokemon-form.interface.ts`.
- **Changed:** `pokemon-page` (one section in the template, one import), `pokemonGeneralInformation.interface.ts` (`forms`), `testing/pokemon-examples.ts` (`forms` everywhere, Charizard and Charizard Mega X), two spec files.
- No change in services, routes or packages.

## Tests

13 new, 182 in total; none was weakened. Four parts were broken on purpose (the condition for an empty list, the name of the current form, the scrolling, the limit to the keyboard), and each made a test fail.

## Quality gates

| Gate | Result |
| --- | --- |
| Build | 0 errors, 0 warnings, initial bundle 388 kB (was 386) |
| Tests | 182 passed, 0 failed |
| Formatting | all changed files match |
| Docker build | not required (no environment, package or Docker file changed); the browser check used this build, without errors or warnings |
| Seen in the browser | headless Edge with the simulated API. **At 360, 920 and 1280 px:** all 550 Pokemon named in any strip (533 have the section; the other 17 are species without one, as the contract says). **360 × 740:** touch, keyboard, Back and Forward, a broken image, 500 with "Try again", 404. No script errors. The simulated lists match the contract's table, its 207 species and its longest strip of 6 |
| Not seen | the real API beyond Rotom Wash and Charizard (opened in revision 2, in the app the owner had running), a real phone, other browsers, a screen reader |

## How to verify manually

Start the API (with contract 005) and `npm start`, then open `http://localhost:4200`. For a phone: the browser's device mode at 360 × 740.

1. **Charizard:** the section "Forms" after "Attack with", with four cards: Charizard (yellow, thick border), Mega X, Mega Y, Gmax (AC1). Tap Mega X: Fire and Dragon, attack with Ground, Rock and Dragon (AC2). Back, then Forward (AC3).
2. **`/Charizard Mega Y`** typed in the address bar: the same cards, Mega Y is yellow (AC4).
3. **Spiritomb:** no section "Forms" (AC5).
4. **Pikachu Libre:** four cards, itself included. Tap Pikachu: three cards, without Pikachu Libre (AC6).
5. **Rotom Wash** at 360 × 740: "Attack with" directly below the header, both tiles visible; then "Forms" with its card in view, the others by swiping (AC8, AC9). At 1280 px "Forms" is at the top on the right (AC13).
6. **Rotom**, with the keyboard: Tab from the search, past "See Levitate first", through the cards, Enter to open one (AC10).
7. **Charizard**, then stop the API and tap Gmax: error screen. Start the API, "Try again" (AC11).
8. **Urshifu Single Strike** and **Squawkabilly Green Plumage** at 360 px: full names (AC12).

## Harness updates

- `features.md`: the section, the order of the page and the contract index. `map.md`: a form also only navigates. `quality.md`: 182 tests, 388 kB.
- `project.md`: the row "Show alternate forms" is removed from the plans, because it is done.

## Risks and follow-ups

- **Deploy the API first.** With an API without `forms`, the page of a Pokemon breaks. The order is in the contract.
- On a desktop the strip shows a thin scrollbar, below the cards, when the forms don't fit.

## Revisions

### Change during development (2027-01-01): the cards of the canvas
The cards got the canvas' look; the first version had a dark band. All gates ran again.

### Revision 1 (2027-01-01): a section of its own
- **Feedback:** "I like the canvas version more since it has its own section called forms I think and it leaves potential room for the recommendation like in canvas "use electric""
- **Changed:** the strip below the header became the section "Forms" with the hint "Weaknesses can differ", at the place the updated contract names (R1, R6, R8, AC5, AC9, AC13). The component is renamed to `alternate-forms-section`. Two tests of the page check the new place instead of the old one, because the contract changed it, and the test of the strip's name now checks the heading.
- **Gates run again:** all, with the results above, and the browser checks.

### Revision 2 (2027-01-01): the scrollbar covered the cards
- **Feedback:** "last thing, when there is more forms, the scroll on hover overlaps the form cards just a little"
- **Cause:** browsers such as Edge draw the scrollbar over the strip and widen it to 10 px under the mouse. Only 6 px were free below the cards, so it covered their lowest 4 px. The earlier browser checks missed it, because headless Edge shows a bar with its own space.
- **Changed:** `$bar-room` in `alternate-forms-section.component.scss`: 16 px below the cards, taken from the empty gap before the next section. Nothing else on the page moves.
- **Seen in the browser:** the running app, headless Edge with overlay scrollbars switched on. Reproduced before the change with Rotom Wash at 1280 and 360 px; after it, the bar is 6 px below the cards. The next section starts at the same height as before (572.8 px at 1280, 688.8 px at 360). With a bar that takes its own space (1280 and 360 px) the next section doesn't move either.
- **Not seen:** Firefox and Safari. No new test: it is layout only, which the tests can't measure.
- **Check it:** Rotom Wash, scroll the forms and move the mouse onto the bar: the cards stay uncovered.
- **Gates run again:** build without errors or warnings (388 kB), 182 tests passed, formatting matches. Docker build not required.
