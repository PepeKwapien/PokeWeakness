# Project map

Where things live, how data flows, and how to run it. Update it when a change adds a folder, route, service, endpoint, environment or dependency.

```
PokeAPI ──crawler──► Postgres ◄── PokemonBasics.API ◄──REST── PokeWeakness (browser)
└───────────── ../PokemonBasics ─────────────┘
```

Angular 22 (standalone components, zoneless, signal inputs), Angular Material 22, RxJS 7.8, SCSS, Vitest. No backend, storage or login of its own.

## Structure (`src/app`)

Files are grouped by kind, not by feature.

| Folder | Holds |
| --- | --- |
| `components/` | All components, pages included, one folder each. The page of a Pokemon is made of `*-section` components |
| `services/` | `PokemonService`, `SearchService`, `RoutingService` |
| `interfaces/` | API responses, and the states of the page and the search |
| `constants/` | Type icons, the Pokemon on the home screen |
| `enums/`, `helpers/` | Stat names; small functions: finding type names in a text, shortening an effect, readable colors, measuring the empty part below a sprite |
| `testing/` | Example answers of the API, for tests only |

`app.config.ts` holds the app-wide providers, `app.routes.ts` the routes.

`docs/screenshots/` (repository root) holds the README's screenshots. Retake them when the look of a screen changes.

Global styles: `src/styles.scss`, with variables, mixins, shared classes and the list of suggestions in `src/styles/`.

## Routes

| Path | Shows |
| --- | --- |
| `/` | Home: `HomePageComponent` |
| `/missingno` | Not found page |
| `/:pokemon` | Page of one Pokemon, by name |

All are lazy. All but home are children of `MainLayoutComponent`, the bar with the logo and the search.

## Data flow

- **Search:** `SearchInput` → `SearchService.pokemonFormControl` → trim, 300 ms debounce, skip repeated → `GET search` → `searchState$` → options of the autocomplete. `setPhrase` puts a text in the field without searching.
- **Selection:** a chosen option, form or member of the evolution only navigates to `/<name>`. **The address decides what is loaded:** `PokemonPage` reads `:pokemon` → `PokemonService.load` → `GET general` → `pokemonState$` (loading, loaded or failed) → the page. Leaving the page clears the state and cancels the request.
- **Failures:** caught inside `switchMap`, so the streams never end. A 404 goes to `/missingno` in place of the failed address, with the name in the state of the history entry; anything else is the state "failed".
- **Home** asks for the featured Pokemon with `getPokemonGeneralInformation`, outside of that state.

## The API

What each endpoint does exactly is described in **`../PokemonBasics/.harness/features.md`**, the source of truth. Don't copy its rules here.

| Endpoint | Used by | Interface |
| --- | --- | --- |
| `GET /pokemon/search/{name}` | `SearchService.getSearchSuggestions` | `PokemonSearchOption[]` |
| `GET /pokemon/general/{name}` | `PokemonService.getPokemonGeneralInformation` | `PokemonGeneralInformation` |

- The response classes are in `../PokemonBasics/PokemonBasics.API/DTOs` and `Models`. JSON is camelCase.
- `image`, `number` and `secondaryType` can be null.
- The API multiplies both types; abilities do **not** change its result (Levitate still shows Ground as effective).

### Working with PokemonBasics

- `../PokemonBasics` is **read only** from this repository. It has its own harness with the same workflow; read its `CLAUDE.md` for the overview, `.harness/features.md` for the endpoints and for what is "in the database, but not served".
- A feature that needs data the API doesn't serve is two contracts: first one in PokemonBasics (endpoint, response), then one here that names it under **Depends on**. The one here stays `blocked` until the other is `done`. Agree on the response's shape in the PokemonBasics contract, with an example, and use the same example in the tests here.
- PokemonBasics promises not to rename, remove or retype a field without a contract. In return, update its consumers table (`.harness/project.md` there, through the owner) when this app starts to use another endpoint.
- Its tester compares routes and field names with `src/app` here, so keep URLs in the services and response shapes in `interfaces/`.

## Environments

| File | API url | Used by |
| --- | --- | --- |
| `environment.ts` | `https://localhost:7237` | `npm start`, tests |
| `environment.docker.ts` | `/api`, which nginx passes on to `pokemon-api:8080` | `npm run docker`, the Docker image |
| `environment.prod.ts` | an Azure address that no longer exists (K6) | `npm run build` |

## Running

**Install:** `npm ci`. Angular 22 needs Node 22.22.3+, 24.15+ or 26+. The Docker image builds with Node 22; if that fails on the version, pull a newer `node:22-alpine`.

**App:** `npm start`, at `http://localhost:4200`. Keep that port: it is the only origin the API's CORS setting allows.

**With data:** start the API in `../PokemonBasics` with its normal launch profile (`https://localhost:7237`, trusted development certificate) and a database the owner has filled. Agents don't set up or fill a database; without one, check behavior with tests and say in the report what wasn't seen in the browser.

**Docker:** `Dockerfile` builds the app and serves it with nginx (`nginx.conf`: unknown paths return `index.html`, `/api/` goes to the API). `docker-compose.yml` runs the published image on port 4200. App and API must share the `pokeweakness-network`; PokemonBasics' compose file joins it too.

**Deployment:** the owner's home server, [pokeweakness.kwapien.dev](https://pokeweakness.kwapien.dev/). Owner only, like publishing the image.
