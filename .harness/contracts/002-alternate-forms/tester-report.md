# Tester report: 002 Switch between alternate forms

**Verdict:** PASS WITH NOTES
**Date:** 2027-01-01
**Diff reviewed:** `ff89f60..working tree`, 17 files

## Summary

All 13 acceptance criteria are met and all gates pass. It is safe to merge, as long as the API with PokemonBasics 005 is deployed first. The browser checks ran against the owner's running app and the **real API** with real data, which the developer had mostly not seen. One low finding: turning the phone can move the open form out of view.

## Quality gates (run by the tester)

| Gate | Result |
| --- | --- |
| Build | pass: 0 errors, 0 warnings, initial bundle 388 kB |
| Tests | pass: 182 as handed over, 183 with the one added here |
| Formatting | pass: all changed files match |
| Docker build | not run: no environment, package or Docker file changed |
| Seen in the browser | headless Edge at 360 × 740 (touch) and 1280 × 900, app on port 4200, real API. 500, 404, slow answers and missing images were simulated in the browser. No script errors |

## Acceptance criteria

| AC | Result | Evidence |
| --- | --- | --- |
| AC1 | ✅ met | Browser: Charizard (current), Mega X, Mega Y, Gmax, all images loaded |
| AC2 | ✅ met | Browser, by touch: `/Charizard Mega X`, Fire/Dragon, x2 Ground, Rock, Dragon, Tough Claws, now current. Avoid and stats: test "shows everything about the chosen form at its own address" |
| AC3 | ✅ met | Browser: Back shows Charizard, Forward shows Mega X, each as the current form |
| AC4 | ✅ met | Browser: direct link, same four forms, Mega Y current |
| AC5 | ✅ met | Browser: Spiritomb has no section or heading. The only template change is one `@if` block (`pokemon-page.component.html:17`), so the rest is laid out as before |
| AC6 | ✅ met | Browser: Pikachu, Gmax, Libre (current), Starter; after choosing Pikachu, Libre is gone. Added test |
| AC7 | ✅ met | Browser: one form with `image` null and one with a 404 show a Pokeball and the name, and both open their page |
| AC8 | ✅ met | Browser at 360 px: Rotom Wash at 248–344 px, a swipe brings the strip back to Rotom, page width stays 360 |
| AC9 | ✅ met | Browser: both tiles end at 492 px, the same with the section removed |
| AC10 | ✅ met | Browser: Tab and Shift+Tab through all six Rotom forms at both widths, each fully visible with a 3 px outline, Enter opens. Accessibility tree: "navigation: Forms" and named links. `aria-current` on the open one. No real screen reader |
| AC11 | ✅ met | Browser: loading screen, 500 with "Try again" at the form's address, 404 to `/missingno`, Back to Charizard |
| AC12 | ✅ met | Browser: on all 533 pages with forms, at 360 and 1280 px, every name is inside its card and below the image |
| AC13 | ✅ met | Browser: order at 360 px is attack, forms, abilities, avoid, x1, stats; at 1280 px forms are first in the right column. No sideways scrolling |

## Findings

### F1 (low): the open form can leave the view when the phone is turned
- **Where:** `alternate-forms-section.component.ts`, the `afterRenderEffect` in the constructor. It runs when the forms or the name change, not when the strip's width does.
- **What happens:** the strip isn't scrolled to the open form again after the width changes. R5 only asks for it when the page opens, so no criterion is broken.
- **Reproduce:** open Rotom Wash at 740 × 360 (all six fit), then turn to 360 × 740. Rotom Wash is at 537–633 px of 360; expected in view. A reload or a swipe brings it back.
- **Suggested fix:** scroll again in a `ResizeObserver` on the strip, when its width changes. Or accept it.

## Test coverage

- **Covered:** order, marking, links, missing and broken images, scrolling, the empty list, switching, Back and Forward, 500 and 404.
- **Added:** `app.routes.spec.ts`, "opens a form that only its own page lists, and leaves it out on the page of another form" (AC6, which had no test).
- **Not covered by tests, only seen in the browser:** the layout (AC8, AC9, AC12, AC13), because jsdom has none.
- No test was weakened or removed.

## Checklist

- [x] Advice: checked with the real API for one type (Pikachu), two types, x4 (Rock on Charizard), x0 (Ground on Charizard), and Levitate (Rotom Wash, hint shown). Missing data: existing test
- [x] `PokemonForm` and `forms` match `PokemonFormDto` and `PokemonGeneralDto`. All 1351 Pokemon found through the search have a `forms` list, and each one with forms is in its own. PokemonBasics is unchanged
- [x] No game data in the code, no other requests
- [x] Existing links work, also written in lowercase (`/rotom wash`)
- [x] No `innerHTML`
- [x] No secret or private address
- [x] Usable at 360 px, by keyboard, and the open form is marked by border and `aria-current` too

## Harness docs

Accurate. Only the test baseline in `quality.md` should now be 183 instead of 182 (the added test; the tester doesn't edit that file).

## Notes and follow-ups

- **Deploy the API first** (migration, crawl, PokemonBasics 005). Without `forms` in the answer, `state.pokemon.forms.length` fails and the page breaks.
- At 30 widths from 320 to 1900 px, a strip that scrolls always shows a cut-off card (Rotom, Charizard, Urshifu).
- Switching quickly is safe: a slow answer for Mega X didn't replace Charizard after Back.
- Not seen: a real phone, Firefox, Safari, a screen reader.
