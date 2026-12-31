# Quality

The gates, the definition of done, what must be tested, and the known issues that already exist (so they aren't blamed on new work).

## Quality gates

Run from the repository root with the Bash tool, after `npm ci` when `node_modules` is missing. The developer runs all of them before handing over; the tester runs them again.

| Gate | Command | Passes when |
| --- | --- | --- |
| Build | `npm run build 2>&1 \| grep -E "rror\|Warning\|Initial Total"` | no errors, and only the known warning: initial bundle over 500 kB (baseline: 675 kB; 1 MB is an error) |
| Tests | `npx ng test --watch=false --browsers=ChromeHeadless 2>&1 \| grep -aE "rror\|FAILED\|TOTAL" \| tail -n 30` | `TOTAL: n SUCCESS`. **Broken today, see K1** |
| Formatting | `npx --yes prettier@2.8.8 --end-of-line auto --check <files you added or changed>` | "All matched files use Prettier code style!" |
| Docker build | `npm run docker 2>&1 \| grep -E "rror\|Warning\|Initial Total"` | only when environments, `angular.json`, packages or Docker files changed: no errors |

- **Until K1 is fixed** the tests gate can't pass, and no contract can be `done`. Fix it first, as a small task of its own.
- Formatting covers only your files: 24 older ones don't match, and reformatting them would bury the real change. When you change one of those, keep its style and say so instead of running `--write` on it.
- A gate that can't run is reported as **not run** with the reason, never as passed.
- When a change alters a baseline, update this file in the same change.
- When a change is visible, also look at it in the browser if you can ([map.md](map.md#running)), at desktop width and at 360 px. Say what was not seen.

Baselines measured on 2026-12-31 on commit a1bdf53, with Node 26.

## Definition of done

1. Every acceptance criterion is met and shown: by a test, or by a manual step in the developer report.
2. All gates pass.
3. New or changed logic has tests, including failure paths.
4. The checklist below holds.
5. The harness describes the new reality: [features.md](features.md) always, the others when affected.
6. The tester report says `PASS` or `PASS WITH NOTES`.

## What must be tested

**Required**
- Services: the request (URL, special characters), and the result for data, empty, 404 and other errors; that the next request still works after an error.
- Components with logic: what is shown for normal, empty and null data; what a click emits.
- Anything that decides what the player is told (grouping, thresholds, warnings, highlights): each boundary, and a case where nothing should be shown.
- Loading and error states of a page.

**Optional:** static text, layout, modules, constants.

Each test must fail if the behavior it describes breaks.

## Checklist

- [ ] The advice is right for: one type, two types, a x4 and a x0 type, an ability that changes the damage (Levitate), a Pokemon without abilities, image or number.
- [ ] Interfaces match the API's DTOs in name, type and null. Nothing was changed in `../PokemonBasics`.
- [ ] No game data was hard-coded, and no request goes anywhere but the API.
- [ ] Existing links (`/charizard`) still work.
- [ ] No text from the API or the user goes into `innerHTML` unescaped.
- [ ] No secret or private address was added to a committed file.
- [ ] Usable at 360 px, with the keyboard, and without relying on color alone.

## Known issues

Not caused by new work. A contract may fix one when it touches that area; then remove it here.

| # | Area | Issue |
| --- | --- | --- |
| K1 | Tests | The suite doesn't compile, so no test runs: `type-highlight.directive.spec.ts` creates the directive without its two arguments. `--exclude` doesn't help. Behind it, 14 of the other 18 tests fail: they miss `HttpClient` or the Material modules, and one expects the text of the Angular starter page. The 4 that pass only check "should create". |
| K2 | Abilities | Type names are highlighted inside other words and lose their capital letter: "Notice", "price" and "background" are marked as ice and ground. It needs whole words only. |
| K3 | Services | After a failed request `PokemonService`'s stream has ended, and only choosing a suggestion restarts it. Opening a Pokemon by URL within the app, such as Back from the not found page, sends no request and shows the spinner forever. |
| K4 | Not found | Every error (500, API not running) is shown as "Pokemon … not found". Opening `/missingno` directly shows no name. |
| K5 | Services | Names go into the URL unencoded: a search for `a/b?c#d` asks for a different path. |
| K6 | Environment | `environment.prod.ts` points to `pokemonapipepe.azurewebsites.net`, which no longer exists (no DNS entry on 2026-12-31). `npm run build` therefore makes an app without data; the Docker image isn't affected. |
| K7 | Interfaces | `PokemonTypeCharacteristics` has `NoTo`, `HalfFrom`, …, but the API sends `noTo`, `halfFrom`, …: they are always undefined. Nothing reads them yet; the recommendations might. `image` and the `number` of a search result can be null, the interfaces say they can't. |
| K8 | Effectiveness | Abilities aren't considered: Pokemon with Levitate show Ground as effective, and nothing on that panel points to the abilities. This is the trap the project wants to warn about ([project.md](project.md#plans)). |
| K9 | Packages | Angular 16 no longer gets updates. See D4 in [conventions.md](conventions.md). |
| K10 | Tooling | No linter, no pipeline, and Prettier isn't a dependency of the project. Gates run locally only. |
