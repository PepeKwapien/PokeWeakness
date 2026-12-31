# Conventions and decisions

How code is written here, and the decisions already made. When in doubt, copy the closest existing example. When existing code breaks a rule, don't fix it unless it is in scope: list it as a follow-up.

## General

- **Stay in scope.** What the contract needs, plus its tests and docs. No drive-by refactors, renames or reformatting.
- TypeScript and templates are strict. No `any` for API data, no `!` to silence a value that can really be missing.
- Prettier decides the formatting (`.prettierrc.json`: 4 spaces, single quotes, 130 columns). `.editorconfig` says 2 spaces; Prettier wins.
- Comments explain why, not what.
- No new package without a reason in the developer report. Check Angular Material and the CDK first.
- No magic values: a number or text with a meaning is a named constant.

## Structure

- Files go in the folder of their kind (`map.md`), named in kebab-case with their kind as a suffix: `base-stat.interface.ts`, `ability-table-fields.const.ts`. Some older interfaces are camelCase; leave them.
- Import across folders with `src/app/...`.
- NgModules, no standalone components (D4). A component is declared where it is used: `PokemonPageModule` for the Pokemon page, `AppModule` for the search and landing page, `SharedModule` (and exported) when more than one module needs it. A new page is a lazy route with its own module.

## Components and services

- Components that display data get it through `@Input()` and know no services; `AbilityTableComponent` is the reference. Pages and containers (`PokemonPageComponent`, `SearchFormComponent`) connect them to services.
- HTTP calls only in `services/`, with the base URL from `environment`. Put user input in a path with `encodeURIComponent` (older calls don't yet, K5).
- Navigation goes through `RoutingService`.
- State lives in a service's `BehaviorSubject`. Templates read it with `async`; a manual `subscribe` in a component is ended in `ngOnDestroy`.
- Handle an error inside `switchMap` (`catchError` on the inner request), so the outer stream survives. The older streams end and are recreated instead (K3); don't copy that.
- Every request has four visible states: loading, data, empty, error.
- An API response has one interface in `interfaces/`, with the exact camelCase names of the JSON and `| null` where the API can return null. Changing it starts in PokemonBasics.

## Look

- Tables, panels, inputs: Angular Material. Reuse `ExpansionPanel`, `TypeBox`, `ProgressBar`, `Spinner` before writing new ones.
- Shared mixins, variables and utility classes are in `src/styles/`. A component's own styles stay in its file, under 2 kB (build budget).
- The color of a type comes from the API with the type. `allPokemonTypes` is only for finding type names in texts.
- Color is never the only sign: show the multiplier, name or number too. Images have an `alt`.
- It must work on a phone (360 px wide): people check it while playing.

## Tests (Jasmine + Karma)

- `<file>.spec.ts` next to the file. Names say the behavior: `it('shows "-" for a multiplier without types')`.
- Import what the component needs (Material modules, `NoopAnimationsModule`, `RouterTestingModule`) or stub its children. Don't hide errors with `NO_ERRORS_SCHEMA`.
- Services: `HttpClientTestingModule`; check the URL and what comes out for data, empty, 404 and 500. Debounce: `fakeAsync` with `tick(300)`.
- Example data has the real shape of an API answer, nulls included.
- Tests never call the real API.
- "Should create" alone isn't coverage.

---

# Decisions

Choices future work must follow. Don't reopen them silently: propose a change in the report, and once the owner accepts, update the entry.

*Written down from the code, the README and the owner's notes when the harness was created. Reasons marked (inferred) still need the owner's confirmation.*

**D1. PokemonBasics is the only source of data.** No calls to PokeAPI, no game data in the code. *Why:* that is what the owner built it for.

**D2. The API calculates, the app displays.** Multipliers, and later threats and recommendations, are worked out in PokemonBasics. *Why:* its vision is to give each project data that needs "no further analysis on their side". *(Inferred for recommendations: confirm it in the first contract about them.)*

**D3. The URL says which Pokemon is shown, by name.** *Why:* pages can be shared; names are the API's public key, its ids change with every crawl.

**D4. Angular 16 with NgModules and Material, for now.** An upgrade, standalone components or another UI library is a contract of its own, best decided together with the new UI. *(Inferred)*

**D5. No accounts, storage or backend here.** *(Inferred)*

**D6. It runs as a Docker image with nginx on the home server.** The browser reaches the API through `/api` on the same address, so production needs no CORS.
