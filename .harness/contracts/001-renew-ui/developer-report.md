# Developer report: 001 Renew the UI

**Status:** implemented, revision 3
**Date:** 2027-01-01
**Needs:** newer PokemonBasics API: no · new package: no

## Summary

The page of a Pokemon now opens on the answer: large tiles with the x4 and x2 types, without opening anything. A tile says "See Levitate first" when the text of an ability names its type, and leads to that ability. Below follow the abilities, "Avoid", x1 (closed) and the stats; on a wide screen abilities and stats stand on the right. Home, search, loading, not found and the new error screen have the same battle-screen look.

Only a 404 now says "not found". Any other failure offers "Try again", and Back and Forward work after a failure (K2, K3, K4, K5 and the null part of K7 are fixed).

It was checked in Edge with a **simulated API** fed with the crawled PokeAPI answers, not with the real API, and not on a real phone.

The old design is the local git tag `old-ui` (not pushed). To see it next to the new one: `git worktree add ../PokeWeakness-old old-ui`.

## Questions for the owner

None.

## Requirement traceability

`P` is `src/app/components`, `S` is `src/app/services`, `H` is `src/app/helpers`. Tests are in the `.spec.ts` next to the file. "Browser" is the check described under [Quality gates](#quality-gates).

| Req | Implemented in | Covered by tests |
| --- | --- | --- |
| R1 | `P/pokemon-page` (html, scss) | "shows what to attack with, with nothing to open, and only x1 closed"; browser: AC2 |
| R2 | `P/pokemon-header`, `P/type-badge` | "shows number, name, image and both types in their colors", "shows one type and one color" |
| R3 | `P/attack-section` | "shows x4 before x2, with multiplier, icon and name" |
| R4 | `H/type-mentions`, `P/attack-section`, `P/pokemon-page` (`showAbility`) | "flags only the type that an ability mentions…", "names every ability that mentions the type…", "leads from the flag to the ability" |
| R5 | `H/type-mentions`, `H/shorten-effect`, `P/ability-card`, `P/ability-section` | "shows the name and the unchanged text…", "shortens a long text until "Show more" is used", "never hides the name of a type"; `shorten-effect.helper.spec.ts` for each boundary |
| R6 | `P/avoid-section` | "shows the groups of Spiritomb, and "None" for the empty one" |
| R7 | `P/neutral-section` | "is closed and says how many types it holds"; browser: keyboard |
| R8 | `P/stats-section`, `P/progress-bar` | "shows a stat of %i as %s" (both sides of each limit), "fills the whole bar, and no more" |
| R9 | `P/pokemon-image` and the sections | "shows missing data as missing", "shows a Pokeball when the image is broken…" |
| R10 | `P/home-page` | "keeps the line, with a Pokeball for the image, when the request fails with %i", "shows a Pokeball for a broken image"; browser: same positions before and after the image |
| R11 | `P/main-layout` | `app.routes.spec.ts`: "leads home with an empty search from the logo" |
| R12 | `P/search-input`, `P/search-form`, `S/search` | "emits the suggestion chosen with the arrow keys and Enter", "shows a message for %j that opens nothing", "searches 300 ms after the last key"; height of the list (`src/styles/search-list.scss`): browser only |
| R13 | `S/search`, `S/pokemon`, `S/routing` | "encodes the phrase / the name in the address" |
| R14 | `P/loading-screen`, `S/pokemon` | "shows nothing of the Pokemon before while the next one loads" |
| R15 | `S/pokemon` (`loadState`), `S/routing`, `P/not-found` | `app.routes.spec.ts`: "names a Pokemon that does not exist…", "opens the not found page without a name" |
| R16 | `P/error-screen`, `P/pokemon-page` | "shows the error screen, and tries again as often as asked", "keeps the address…" |
| R17 | `S/pokemon`, `S/routing` (`replaceUrl`) | `app.routes.spec.ts`: "shows the right Pokemon with Back and Forward, also after failures in between" |
| R18 | `H/readable-colors`, `src/styles/` | all 18 colors in `readable-colors.helper.spec.ts`; browser: 360 px, keyboard, reduced motion |
| AC26 | `app.routes.ts` | "opens the Pokemon in the URL and loads it" (`/charizard`) |

## Decisions and rationale

### "Show more" cuts after a sentence, and never hides a type
- **Chosen:** a text of more than 240 characters (about six lines on a phone) shows its first whole sentences. If a type is named further down, everything up to the end of that sentence is shown too. If that would hide fewer than 60 characters, the text stays whole.
- **Alternatives considered:** cutting by lines with CSS (can't know which words it hides); leaving out the middle and showing only the sentences that name a type.
- **Why:** right advice first: a sentence is never shown without what comes before it. Leaving out the middle saves almost nothing more: for 90% of the Pokemon 564 against 545 characters.
- **Trade-offs:** texts that name a type at the end stay long, such as Lightning Rod (Pikachu). Over 800 characters are left for 53 Pokemon, before 186.

### The address alone decides what is loaded
- **Chosen:** choosing a suggestion only navigates. The page reads the name from the address and tells `PokemonService` to load it. The service publishes one state: loading, loaded or failed. Errors are caught inside `switchMap`, and leaving the page cancels the request.
- **Alternatives considered:** keep the old streams and restart them in more places.
- **Why:** D3 and `conventions.md`. It removes the cause of K3, and one state can't show the old Pokemon while the next loads (AC18).
- **Trade-offs:** Back loads again instead of using a cache. Choosing the Pokemon whose error screen is open doesn't change the address, so that case means "Try again" (`SearchFormComponent.openPokemon`).

### Not found replaces the failed address
- **Chosen:** a 404 opens `/missingno` with `replaceUrl`, and the name travels in the browser's history entry.
- **Alternatives considered:** the name as a query parameter, or in a service.
- **Why:** Back can't return to the failed address and loop (AC21). The name survives a reload, and `/missingno` opened directly has none (AC19).
- **Trade-offs:** a shared `/missingno` link shows no name.

### Home is a page of its own
- **Chosen:** home stands alone, all other screens are children of a layout with the bar.
- **Alternatives considered:** keep `LandingPageComponent` always on screen and switch its look.
- **Why:** no component asks "am I on home?". Everything loads when needed, so the initial bundle fell from 636 to 386 kB and the known build warning is gone.
- **Trade-offs:** the animation between home and page is gone. The canvas has none.

### One component per section, in an order that fits the keyboard
- **Chosen:** each section gets its data through `input()`. `PokemonPageComponent` only places them, with a grid on a wide screen.
- **Why:** a later plan is one new component and one line in the page.
- **Changed from the plan:** abilities now hold "Show more" buttons, so they come right after the tiles in the document too. Tab moves in the order that is seen.
- **Trade-offs:** on a phone a screen reader hears the stats before "Avoid".

### Type names are found without `innerHTML`
- **Chosen:** one function splits a text into plain parts and whole type names. Highlight, flag and "Show more" all use it. Names and colors come from the API's answer, so `allPokemonTypes` is removed.
- **Alternatives considered:** repair the regular expression in `TypeHighlightDirective`.
- **Why:** highlight and flag can't disagree, nothing needs escaping, and the app has one list of game data less (D1).

### Contrast: changes to the canvas
- **Chosen:** text on a type color is navy or white, whichever is easier to read. The icon behind a tile is tinted away from the text color. The focus ring is yellow on navy.
- **Why:** on the canvas 12 types fall below 4.5:1 where text and icon overlap, and the blue ring has 2.04:1 on navy.

### Search: Material's autocomplete on our own field
- **Chosen:** `matAutocomplete` for the list and the keyboard, on a plain field as on the canvas. Messages are disabled options.
- **Height (revision 3):** rows of 56 px instead of 76, four and a half of them visible, the rest by scrolling. Never more than half of the screen without the field, so the list always fits below or above it.
- **Alternatives considered:** showing only the first few results. In the API's order that could hide the very Pokemon the player typed.
- **Trade-offs:** on home in a window lower than about 810 px the list still opens above the field and covers the tagline and part of the logo, but isn't cropped.

### Small Pokemon are measured, not guessed (revision 3)
- **Chosen:** the sprites are 96 px squares with a different empty part below each Pokemon (Turtwig 28%, Gyarados 10%). When one is loaded, the app reads its pixels, finds the lowest visible one and moves the Pokemon down onto the shadow. Large ones stay where they were.
- **Alternatives considered:** moving the shadow up for everyone (large Pokemon would then stand in front of it); asking PokemonBasics for the value (a contract there for a detail of the look).
- **Why:** it is right for each sprite and needs no data.
- **Trade-offs:** the image's server must allow reading it (CORS); GitHub, where the API's addresses point, does. Should the images move to a server that doesn't, the header and home would show a Pokeball. Flying Pokemon such as Zubat come down too: the app can't tell who hovers.

### A Pokeball holds the place of an image (revision 3)
- **Chosen:** home always reserves the platform. A Pokeball stands on it until Spiritomb is loaded, and stays when it can't be. The header does the same while its sprite loads.
- **Alternatives considered:** an empty space; removing the platform after a failure, which would move the text again.
- **Trade-offs:** the wait itself isn't shorter: the image can only be requested after the API's answer.

## Assumptions

- **Ability without a text** (Illuminate; the API sends "" or "-"): "No description available".
- **A broken image address** counts as no image. On home too: R10 says "without it", and I read the Pokeball as meeting that.
- **An empty search field** clears the suggestions, and choosing a Pokemon or going home does too.
- **The same text after a failed search** is searched again. The message is now "There was an error. Type again to retry."
- **Labels** follow the canvas: "Sp. Atk", "Sp. Def"; "Check its ability first" or "abilities", by their number.
- **A new page starts at the top**, also with Back.
- **A type without a color** gets a white tile with navy text.

## Changes

| Where | New | Changed | Removed, with their tests |
| --- | --- | --- | --- |
| `components/` | `main-layout`, `home-page`, `pokemon-header`, `attack-section`, `ability-section`, `ability-card`, `avoid-section`, `neutral-section`, `stats-section`, `type-badge`, `type-icon`, `pokeball`, `pokemon-image`, `loading-screen`, `error-screen` | `pokemon-page`, `not-found`, `search-form`, `search-input`, `progress-bar` | `landing-page`, `expansion-panel`, `ability-table`, `stats-table`, `type-effectiveness-table`, `type-box`, `spinner` |
| `services/` | | all three | |
| `helpers/` | `type-mentions`, `shorten-effect`, `readable-colors` | | `display-column-names-type`, `subscription-creation-validator` |
| `interfaces/` | `pokemon-state`, `search-state`, `type-icon` | null for `image`, `number`, `secondaryType` | `base-stat`, `typesEffects` |
| `constants/`, `directives/`, `enums/` | `type-icons`, `featured-pokemon` | `pokemon-stats` (labels) | table fields, `allPokemonTypes`, `type-highlight` |
| Other | `testing/pokemon-examples.ts`, `styles/mixins.scss`, `styles/search-list.scss` | `app.*`, `index.html` (fonts), `styles/` | `pokeball.png` |

## Tests

169 tests, before 45 (157 before revision 3). The removed components' behavior is covered again by the new ones. `app.component.spec.ts` is gone because the component is only an outlet; `app.routes.spec.ts` now runs the whole app with its real routes and a simulated API.

Failure paths: 404, 500 and no connection for both services and for home, a request that works after each, a late answer after leaving the page, a broken image.

Five deliberate breaks (no `replaceUrl`, no word boundary, 500 treated as 404, wrong cut of a text, selectable messages) each made at least one test fail, and so did two in revision 3 (sprite shown before it is measured, measure of the image before kept).

## Quality gates

| Gate | Result |
| --- | --- |
| Build | no errors, no warnings, initial bundle 386.14 kB (before 635.79 kB with a warning) |
| Tests | 169 passed |
| Formatting | all added and changed files pass |
| Docker build | `npm run docker`: no errors, no warnings. The image itself was not built |
| Seen in the browser | headless Edge, the Docker build of the app, a simulated API with the crawled answers. **At 360 × 740:** AC2, AC4, AC9, AC14, AC17, AC19 to AC23, AC25, AC27, reduced motion, and 14 Pokemon with long names or missing data. **At 1280 × 800:** home, search, Druddigon, Nosepass, Rotom Wash. No console errors |
| Revision 3 | same setup. The list for "char" on home and on Turtwig's page at nine sizes from 360 × 568 to 3840 × 2160: never cropped, below the field on home at 3840 × 2160, 2560 × 1300, 1920 × 940 and 360 × 740. Arrow keys reach the last suggestion. Home with an API that answers after 3 s: nothing moves, at 1280 and 360 px. Turtwig, Pikachu, Joltik, Zubat, Rotom Wash, Gyarados, Wailord on the platform. The other checks above weren't repeated |
| Not seen | the real API, the app behind nginx, a real phone with touch and its on-screen keyboard, other browsers, a screen reader |

## How to verify manually

Start the API, then `npm start`, and open `http://localhost:4200`. For a phone: the browser's device mode at 360 × 740.

1. **Rotom Wash** on a phone (AC2, AC3, AC4): #479, Electric and Water; Grass x2 and Ground x2 without scrolling. "See Levitate first" on Ground marks Levitate; Grass has no flag.
2. **Gyarados** (AC1): Electric x4, then Rock x2.
3. **Spiritomb** (AC8, AC9): x0 Normal, Fighting, Psychic; x0.25 None; x0.5 Poison; x1 closed with 13 types.
4. **Nosepass** (AC5): the Steel tile says "See Magnet Pull and Sand Force first".
5. **Druddigon** (AC27): Sheer Force and Mold Breaker have "Show more", Rough Skin doesn't.
6. **Pikachu** (AC3): one type, one color. Its flag names Lightning Rod, as you accepted.
7. **Koraidon Limited Build** and **Zygarde Mega** (AC11): a Pokeball instead of the image; "Abilities unknown".
8. Search "rotom", choose Rotom Wash with the arrow keys and Enter (AC14). Search "zzzzzzzz": the message opens nothing (AC15).
9. From home open `/pikachoo`, then press Back (AC19, AC21): it is named, and Back leads home.
10. Stop the API and open `/Gyarados` (AC20): error screen, same address. Start the API and press "Try again".
11. Press only Tab and Enter on Druddigon (AC25): every stop has a visible ring.
12. **"char"** on home and on a Pokemon's page (revision 3): four and a half rows right at the field, the rest by scrolling.
13. **Turtwig**, **Joltik**, then **Gyarados**: the small ones stand on the shadow, Gyarados is where it was.
14. Restart the API and open home: a Pokeball stands where Spiritomb appears, and nothing moves.

## Harness updates

`features.md` (all screens, index), `project.md` (plan done), `map.md` (structure, routes, data flow), `conventions.md` (look, sections, navigation, example data, the note about Spiritomb at D1), `quality.md` (K2 to K5 and part of K7 removed, K8 reworded, new baselines). Revision 3: `features.md`, `map.md`, `conventions.md`, `quality.md` (baseline).

## Risks and follow-ups

- **No flag doesn't mean safe:** Filter or Solid Rock weaken every super effective hit but name no type. The note above the abilities covers this until the API serves blocked types.
- **Highlights without meaning:** "Water Absorb" inside Mold Breaker's text highlights Water, because it is a whole word.
- **Special characters behind nginx:** `proxy_pass` with a path decodes `%2F`, so a search for `a/b` probably ends in the error message in Docker. No Pokemon has a slash in its name.
- **On a phone** the field in the bar keeps the focus after choosing a suggestion (Material does that, as before), so the on-screen keyboard may stay open over the page. Worth a look on a real phone.
- **Order of the suggestions:** the API returns them unsorted, so Charmeleon can come before Charmander. It stays so for now; the natural place to rank them is the search in PokemonBasics.
- **Slow Spiritomb:** probably the API's first answer after its start. Not measured, because the real API was stopped during this run.
- **README:** its screenshots show the old design.
- **For PokemonBasics:** which types an ability blocks or weakens, a short effect text, and the overworld effect, which is all there is for Illuminate.

## Revisions

### Revision 1 (2026-12-31)
"001, but the current design should have a tag in git repository of old-ui or something similar" and "plan first then" → the tag `old-ui` exists locally, made before this run; this plan written. No code changed.

### Revision 2 (2026-12-31)
"001 show more, keep the flags, wide-screen home ok" → implemented, with "Show more" (R5, AC27), flags as in R4 and the proposed home on a wide screen. Differences from the plan: abilities are read right after the tiles, `ability-card` and `shorten-effect` were added, the helper is called `readable-colors`. All gates run.

### Revision 3 (2027-01-01)
"the recommendation list is so long it occupies space to the top bar of the screen [...] the top is even cropped" → shorter rows, at most four and a half visible, never cropped.
"charmeleon appears first on the list, before charmander" → the API sends them in no order. "Well the order can stay as it is for now" → unchanged.
"I also dont like how smaller pokemons float above the shadow" → each sprite is measured and put on the shadow.
"the image of spiritomb loads slowly on first start [...] and shifts the view" → a Pokeball holds its place. The wait itself isn't shorter.
The test of the broken image on home now expects that Pokeball.
