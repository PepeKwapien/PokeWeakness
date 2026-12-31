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
| `components/` | All components, pages included, one folder each |
| `services/` | `PokemonService`, `SearchService`, `RoutingService` |
| `interfaces/` | API responses and view models |
| `constants/` | Type names with colors, table columns |
| `directives/`, `enums/`, `helpers/` | Type highlighting; stat names; small functions and types |

`app.config.ts` holds the app-wide providers, `app.routes.ts` the routes.

Global styles: `src/styles.scss`, with variables, mixins and utility classes in `src/styles/`.

## Routes

| Path | Shows |
| --- | --- |
| `/` | Landing page: logo and search |
| `/missingno` | Not found page (lazy) |
| `/:pokemon` | Page of one Pokemon, by name (lazy) |

`LandingPageComponent` is always on screen, above the router outlet: it holds the search and shrinks to a small logo outside `/`.

## Data flow

- **Search:** `SearchInput` → `SearchService.pokemonFormControl` → trim, 300 ms debounce, skip repeated and empty → `GET search` → `searchedPokemonSubject` → autocomplete options.
- **Selection:** a clicked option, or the `:pokemon` in the URL → `PokemonService.pokemonNameSubject$` → clears the old data, navigates to `/<name>` → `GET general` → `pokemonGeneralInformationSubject$` → `PokemonPage`. While it is `undefined`, the page shows the spinner.
- An error ends an RxJS stream. `createPokemonGeneralSubscription` and `createSearchPhraseSubscription` start it again; callers must do that after an error (see K3 in [quality.md](quality.md#known-issues)).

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
