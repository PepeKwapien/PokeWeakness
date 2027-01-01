# Tester report: 001 Renew the UI

**Verdict:** PASS WITH NOTES
**Date:** 2027-01-01
**Diff reviewed:** `1c1654c..working tree`, 156 files (nothing is committed yet)

## Summary

Every acceptance criterion is met, and it is safe to merge. I checked it in headless Edge against the **real API** with its database (both were already running), which the developer hadn't seen. The advice matches the API for every Pokemon I opened. Two low findings: on home at laptop sizes the list of suggestions hides the whole logo, and `angular.json` has a change that no report mentions.

## Quality gates (run by the tester)

| Gate | Result |
| --- | --- |
| Build | pass: no errors or warnings, initial bundle 386.14 kB |
| Tests | pass: 169 passed |
| Formatting | pass for everything in `src`. `angular.json` fails, see F2. The five changed `.harness/*.md` fail too, but did so before this change |
| Docker build | `npm run docker` passes: no errors or warnings. The image was not built |
| Seen in the browser | headless Edge, `localhost:4200` with the real API; failures were simulated by intercepting requests. No page errors in the runs that recorded them |

## Acceptance criteria

"Seen" means in the browser.

| AC | Result | Evidence |
| --- | --- | --- |
| AC1 | ✅ met | seen: `x4 Electric`, `x2 Rock` |
| AC2 | ✅ met | seen at 360 × 740: both tiles end at 492 px |
| AC3 | ✅ met | seen: `#479 Rotom Wash Electric Water`; "shows one type and one color" |
| AC4 | ✅ met | seen: only Ground has "See Levitate first", and it focuses Levitate with an outline |
| AC5 | ✅ met | seen: Nosepass, "See Magnet Pull and Sand Force first" on Steel |
| AC6 | ✅ met | "does not flag a type whose letters are part of another word", "shows the name and the unchanged text…" |
| AC7 | ✅ met | `ability-section.component.html`: the note has no condition |
| AC8 | ✅ met | seen: Fighting, Normal, Psychic / None / Poison |
| AC9 | ✅ met | seen: closed with 13 types, opens with Enter, toggles by mouse |
| AC10 | ✅ met | seen with 41, 42, 83, 84, 107 and 255; 108 and 120 in `progress-bar.component.spec.ts` |
| AC11 | ✅ met | seen with made-up data: no "null", no `<img>` |
| AC12 | ✅ met | seen: image and link work; Pokeball and working link with the API or the image blocked |
| AC13 | ✅ met | seen: home with an empty field |
| AC14 | ✅ met | seen: arrow keys with Enter, and a click |
| AC15 | ✅ met | seen: both messages open nothing; typing on after an error searches again |
| AC16 | ✅ met | "shows a suggestion without image and number…" |
| AC17 | ✅ met | seen: `/pokemon/search/a%2Fb%3Fc%23d` and `/pokemon/general/a%2Fb%3Fc%23d` |
| AC18 | ✅ met | seen with a 2 s delay: only "Looking up Gyarados…" below the bar |
| AC19 | ✅ met | seen: "No Pokemon called pikachoo", also after a reload; opened directly "No such Pokemon" |
| AC20 | ✅ met | seen with Gyarados: 500, then no connection on "Try again", then loaded; the address stayed |
| AC21 | ✅ met | seen inside the app and with a typed address |
| AC22 | ✅ met | seen for Back and Forward; with failures in between in `app.routes.spec.ts` |
| AC23 | ✅ met | seen: no sideways scrolling for home, not found and Druddigon at 320 to 900 px, Tatsugiri Stretchy Mega and 6 others at 360 and 1280 px |
| AC24 | ✅ met | `readable-colors.helper.spec.ts`; the 18 colors in the tests equal those of the real API |
| AC25 | ✅ met | seen: every Tab stop on home, Rotom Wash (the flag leads to Levitate with Enter), Druddigon and the error screen has a visible 3 px ring |
| AC26 | ✅ met | seen: `/charizard` opens Charizard |
| AC27 | ✅ met | seen: Sheer Force 94 → 460 and Mold Breaker 410 → 1544 characters with Enter; Rough Skin has no button |

R5 was also run over the 315 English ability texts in the crawler's answers: 66 are shortened, and none hides or changes a type name.

## Findings

### F1 (low): on home, the list hides the whole logo at laptop sizes
- **Where:** `src/styles/search-list.scss`, `home-page.component.scss`
- **What happens:** the list opens above the field and covers the logo and the tagline. It isn't cropped and leaves at least 77 px free at the top, so I read R12 as met. The developer report says "part of the logo"; it is all of it.
- **Reproduce:** home at 1366 × 650, type "char": list 170 to 422 px, logo 172 to 275 px. The same at 1280 × 720 and 1280 × 800. On a phone at 360 × 740 and on all other pages the list opens below.
- **Suggested fix:** if the owner minds, place the field higher on home in low windows, so the list fits below it.

### F2 (low): `angular.json` has a change that isn't in the developer report
- **Where:** `angular.json`, `"cli": { "analytics": false }`
- **What happens:** harmless, but undocumented, and its indentation fails Prettier, which the file passed before. It may come from the Angular CLI's own question about analytics; I couldn't confirm who made it.
- **Reproduce:** `npx prettier --end-of-line auto --check angular.json`
- **Suggested fix:** keep it and format the file, or revert it.

## Test coverage

Services, routes, helpers and sections are covered, failures included. I added no tests.

**A mistake of mine, repaired:** I overwrote the developer's `type-badge.component.spec.ts`, which git doesn't track yet. I restored its full source from the source map in Angular's test cache, and the count is 169 again.

## Checklist

- [x] The advice is right: one type (Pikachu), two types, x4 and x0 (Gyarados), Levitate (Rotom Wash, Bronzong), missing data
- [x] Interfaces match the DTOs, except K7. I changed nothing in `../PokemonBasics`; its uncommitted files were there before I started
- [x] No hard-coded game data; requests go to the API, to the image addresses it sends, and to Google Fonts
- [x] `/charizard` works
- [x] No `innerHTML`
- [x] No secret or private address added
- [x] Usable at 360 px, with the keyboard, without color alone

## Harness docs

Accurate. `features.md`, `map.md`, `conventions.md` and `quality.md` describe what I saw.

## Notes and follow-ups

- **Not seen by me:** the app behind nginx, a real phone with its on-screen keyboard, other browsers, a screen reader.
- Searching for only "." or ".." shows the error message, because the browser shortens that address. No Pokemon needs it.
- K8 still holds: a tile without a flag can still be a trap. The note above the abilities is the only warning.
- The README's screenshots show the old design (already in the developer report).
