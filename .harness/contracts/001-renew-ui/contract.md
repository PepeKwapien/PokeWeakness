---
id: 001
title: Renew the UI
status: done # draft | ready | in-development | in-review | in-testing | done | blocked
---

# Renew the UI

## Goal

The player sees what to attack with as soon as the page of the selected Pokemon opens, without opening a panel, on a phone too. When the text of an ability mentions one of those types, the page points to it, so Ground against Rotom Wash no longer looks like a safe choice. The app looks like a battle screen of the games, and has a place for each of the owner's later plans.

## Depends on

Nothing: the API already serves it (`GET /pokemon/search/{name}`, `GET /pokemon/general/{name}`).

## Scope

**In scope**

- New look of all screens: home, search, Pokemon page, loading, not found, and a new error screen.
- The known issues this work runs into: K2, K3, K4, K5, and from K7 only that `image` and `number` can be null.

**Out of scope**

- Recommendations, blocked types ("x2 → x0"), threat moves, forms and evolutions: the canvas row "Later". The page only has to leave room for them.
- Working out what an ability does. The flag (R4) says only that its text mentions the type.
- The rest of K7 (`NoTo`, `HalfFrom`, …), K6, a dark theme, another UI library, changes to PokemonBasics.

## Requirements

**Pokemon page**

- **R1.** From top to bottom on a phone: header, "Attack with", abilities, "Avoid", x1, base stats. On a wide screen abilities and stats may stand beside the rest. Only x1 and the rest of a long ability text (R5) are folded away.
- **R2.** The header shows the image, number, name and types, in the colors of its types.
- **R3.** "Attack with" shows each x4 and x2 type as a large tile with multiplier, icon and name, x4 first.
- **R4.** A tile says "See <ability> first" when the text of one of the abilities contains the name of that type as a whole word, in any case. It leads to that ability. When several abilities mention it, all are named. Only tiles get this flag.
- **R5.** The abilities show name and effect, with the note that the numbers don't count abilities. Type names in the effect are highlighted as whole words only, and the text itself stays unchanged (K2). A long effect shows its first lines and "Show more", which opens the rest. A highlighted type name is never hidden: the visible part always includes every one of them.
- **R6.** "Avoid" shows the types of x0, x0.25 and x0.5, each group with its multiplier. An empty group says "None".
- **R7.** x1 is one closed row with the number of types; opening it shows them.
- **R8.** The six base stats are shown with number and bar. 120 or more is a full bar, and the color changes at 35%, 70% and 90%, as today.
- **R9.** Missing data is shown as missing: no image → a Pokeball outline; no number → no number, not "#null"; no abilities → "Abilities unknown"; no x4 and x2 types → "No type does extra damage".

**Search and home**

- **R10.** Home shows the logo, the tagline, the search, and below it a line about Spiritomb with its image and a link to its page. The image comes from the API; when it can't be loaded, the line and the link stay without it.
- **R11.** On every other screen a bar at the top holds the small logo, which leads home, and the search.
- **R12.** Suggestions show image, name and number. One can be chosen by click, touch or keyboard, and each way opens its page. The messages for no match and for an error open nothing. Matching, order and the 300 ms delay stay. The list is short and never covers the top of the screen or gets cropped.
- **R13.** Names are encoded in the API's address (K5).

**Loading and failures**

- **R14.** While a Pokemon loads, a loading screen with a Pokeball is shown.
- **R15.** Only a 404 leads to `/missingno`. It names the Pokemon that wasn't found, or shows a message without a name when it isn't known (K4).
- **R16.** Any other failure shows the error screen with "Try again", and the address of the Pokemon stays.
- **R17.** After any failure the next Pokemon loads normally, also with Back and Forward. Back from `/missingno` leads to the screen before the failed one, not into a loop (K3).

**Everywhere**

- **R18.** Usable from 360 px width, with the keyboard, and without relying on color alone. Text has a contrast of at least 4.5:1 on every type color (3:1 from 24 px). Animations stop when the system asks for reduced motion.

## Acceptance criteria

**Pokemon page**

- **AC1** (R1, R3). Given Gyarados, when its page opens, then Electric x4 comes before Rock x2 as tiles, with nothing to open first.
- **AC2** (R1). Given Rotom Wash at 360 × 740, when its page opens, then the header and both tiles are visible without scrolling.
- **AC3** (R2). Given Rotom Wash, then the header shows #479, its name, Electric and Water. Given a Pokemon with one type (Pikachu), then it shows one type and one color.
- **AC4** (R4). Given Rotom Wash, then the Ground tile says "See Levitate first" and leads to Levitate, and the Grass tile has no flag.
- **AC5** (R4). Given two abilities whose texts mention the type of one tile, then the tile names both.
- **AC6** (R4, R5). Given an effect with "Notice", "price" and "background", then neither Ice nor Ground is highlighted or flagged. Given "Ground-type", then "Ground" is highlighted and keeps its capital letter.
- **AC7** (R5). Given any Pokemon, then the abilities carry the note that the numbers don't count them.
- **AC8** (R6). Given Spiritomb, then x0 shows Normal, Fighting and Psychic, x0.25 shows "None", and x0.5 shows Poison.
- **AC9** (R7). Given Spiritomb, then the x1 row is closed and says 13 types; opened with mouse or keyboard, it lists them.
- **AC10** (R8). Given the stats 41, 42, 83, 84, 107, 108, 120 and 255, then the colors change between 41 and 42, 83 and 84, 107 and 108, and the last two bars are full, not longer.
- **AC11** (R9). Given an answer with `image`, `number` and `secondaryType` null, no abilities, and empty `double` and `quadruple`, then each is shown as R9 says, and nowhere is there "null", "undefined" or a broken image.
- **AC27** (R5). Given Druddigon, when its page opens, then its long effects are shortened with "Show more", and opening one, by mouse or keyboard, shows the whole text. Given a long effect that mentions a type near its end, then that type name is visible before "Show more" is used. Given a short effect, then there is no "Show more".

**Search and home**

- **AC12** (R10). Given home, then the Spiritomb line has its image, and its link opens `/Spiritomb`. When the request for the image fails, then the line and the link are still there and work, without a broken image.
- **AC13** (R11). Given any Pokemon page, when the small logo is clicked, then home opens with an empty search.
- **AC14** (R12). Given "rotom" in the search, when Rotom Wash is chosen with the arrow keys and Enter, or by a click, then its page opens.
- **AC15** (R12). Given a text without a match, or a failed search, then the list says so, choosing the message opens nothing, and typing again searches again.
- **AC16** (R12). Given a suggestion without image or number, then it shows neither "#null" nor a broken image.
- **AC17** (R13). Given a search for `a/b?c#d`, then the app requests `/pokemon/search/a%2Fb%3Fc%23d`; opening a Pokemon encodes its name the same way.

**Loading and failures**

- **AC18** (R14). Given a request that is still running, then the loading screen is shown, and nothing of the Pokemon opened before.
- **AC19** (R15). Given `/pikachoo` and a 404, then `/missingno` opens and names "pikachoo". Given `/missingno` opened directly, then the message has no name and no gap.
- **AC20** (R16). Given Rotom Wash and a 500 or no connection, then the error screen is shown and the address is still Rotom Wash's. When "Try again" is pressed and the API answers, then its page is shown; when it fails again, the error screen returns.
- **AC21** (R17). Given home, then `/pikachoo` with a 404, when Back is pressed, then home is shown.
- **AC22** (R17). Given Rotom Wash and then Gyarados, when Back and Forward are pressed, then each time the right Pokemon is shown, also after a failure in between.

**Everywhere**

- **AC23** (R18). Given 360 px width, then no screen scrolls sideways, also with a long name (Tatsugiri Stretchy Mega).
- **AC24** (R18). Given all 18 type colors, then the text on each reaches the contrast of R18.
- **AC25** (R18). Given only the keyboard, then every link, suggestion, button and the x1 row can be reached and used, with a visible focus.
- **AC26**. Given an existing link such as `/charizard`, then it still opens that Pokemon.

## Game rules and edge cases

- The API's numbers don't include abilities. Levitate really blocks Ground, but the app can't know that yet, so it points to the text and claims nothing.
- The flag will sometimes point to an ability that doesn't change the damage. The owner accepts this.
- Spiritomb (Ghost/Dark) has one weakness, Fairy, and three x0 types. Gyarados has a x4 and a x0 type. Rotom Wash has an x0.25 type (Steel) and no x0 type.
- As far as we know every current Pokemon has a weakness, so "No type does extra damage" needs made-up test data.

## Look and behavior

Canvas: [PokeWeakness redesign](https://claude.ai/artifact/BxU1LEvJw8bnt1bhghvEcE), row "Step 1". It is private to the owner. Where it and this contract differ, the contract wins.

| Screen                        | On the canvas                                    |
| ----------------------------- | ------------------------------------------------ |
| Home, phone                   | `Home.dc.html`                                   |
| Search, phone                 | `Search.dc.html`                                 |
| Pokemon page, phone / desktop | `Main.dc.html` / `Pokemon-Desktop.dc.html`       |
| Loading, not found, error     | `State-Loading`, `State-NotFound`, `State-Error` |

- **Battle screen:** the header is split diagonally into the colors of both types, with a Pokeball outline behind. The image stands on a platform, enlarged with sharp pixels (it is a 96 px sprite). Number, name and types are on a white plate with a dark border and a hard shadow.
- **Tiles** look like the move buttons of the games: filled with the color of the type, a cut corner, a large icon in the background.
- **Colors:** navy `#152B5C` (bar, home), yellow `#FFCB05` (accent, button), text `#14213D`, background `#EDF2FA`. Type colors come from the API.
- **Fonts:** Kanit for headings, names and numbers, Figtree for the rest, loaded from Google Fonts like Roboto today.
- **Type icons:** 18 simple icons drawn for this app, on the canvas as SVG. A type without an icon shows color and name.
- **Not drawn:** home and search on a wide screen. The developer proposes them in the same style.

## Preferences

- Split the page into sections that can be added and moved independently, so each later plan is a new section and not a rebuild.
- Angular Material stays for the search; the panels and tables of the Pokemon page aren't needed any more. Remove components that are no longer used, with their tests, and say so in the report.
- Start with `/develop 001 plan only`.
- Update the harness: `features.md`, "Look" in `conventions.md` (it names `ExpansionPanel` as a component to reuse), the data flow in `map.md`, and the fixed issues and baselines in `quality.md`. Record there too that Spiritomb's name on the home screen is a text the owner chose, not an exception to D1 for game data.

## Open questions

None.

## Changes

<!-- Filled in when the agreed scope changes. Date + what changed + why. -->

- **2026-12-31**, after the plan: long ability texts are shortened with "Show more" (R1, R5, new AC27), because real texts are up to about 2000 characters long and push "Avoid" far down on a phone.
- **2026-12-31**, after the plan: the flags stay as in R4, also where the ability doesn't change the damage (Lightning Rod on a Ground tile). The proposal for home on a wide screen in the developer report is accepted.
- **2027-01-01**, after the owner's review: the list of suggestions gets shorter (R12). Its order stays the API's for now: the owner first asked why Charmeleon comes before Charmander, then decided to leave it. Small Pokemon stand on their platform instead of floating above it (Turtwig). Home doesn't shift when Spiritomb's image arrives late (R10).
