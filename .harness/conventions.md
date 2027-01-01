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

- Files go in the folder of their kind (`map.md`), named in kebab-case with their kind as a suffix: `search-state.interface.ts`, `type-icons.const.ts`. Some older interfaces are camelCase; leave them.
- Import across folders with `src/app/...`.
- Standalone components (D4), without `standalone: true` because it is the default. A component lists what its template uses in `imports`. A new page is a `loadComponent` route in `app.routes.ts`.

## Components and services

- Components that display data get it through `input()` and know no services; `AvoidSectionComponent` is the reference. Pages and containers (`PokemonPageComponent`, `SearchFormComponent`) connect them to services.
- The page of a Pokemon is a list of independent sections. A new one is a `*-section` component and one line in `PokemonPageComponent`; it uses the classes `section`, `section-heading` and `card`.
- Use `input()`, `output()`, `computed()`, `inject()`, `@Service()` and `@if`/`@for`, not `@Input()`, getters, constructor injection, `@Injectable` or `*ngIf`. Track `@for` by something stable, such as the name.
- **There is no zone.js, and components are `OnPush`:** the page only updates when a signal it reads changes, an `async` pipe emits, an input changes or its own event fires. A plain field changed from elsewhere is not shown. Never replace a subject that a template subscribes to; emit on it.
- HTTP calls only in `services/`, with the base URL from `environment`. Put user input in a path with `encodeURIComponent`.
- Navigation from code goes through `RoutingService`; a link is an `<a routerLink>`. Choosing a Pokemon means navigating to it: only its page loads it.
- State lives in a service's `BehaviorSubject`. Templates read it with `async`; a manual `subscribe` in a component is ended in `ngOnDestroy`.
- Handle an error inside `switchMap` (`catchError` on the inner request), so the outer stream survives.
- Every request has four visible states: loading, data, empty, error.
- An API response has one interface in `interfaces/`, with the exact camelCase names of the JSON and `| null` where the API can return null. Changing it starts in PokemonBasics.

## Look

- It looks like a battle screen of the games: navy and yellow, hard shadows, tiles like move buttons, sprites enlarged with sharp pixels (multiples of 96 px). Kanit for headings, names and numbers, Figtree for the rest.
- Reuse `TypeBadge`, `TypeIcon`, `PokemonImage`, `Pokeball`, `ProgressBar`, and the mixins `heading`, `plate` and `platform`, before writing new ones. An image on a `platform` is a `PokemonImage` with `[standing]="true"`. Angular Material is used for the search's autocomplete.
- Shared mixins, variables and utility classes are in `src/styles/`. A component's own styles stay in its file, under 2 kB (build budget).
- The color of a type comes from the API with the type. Text on it gets its color from `readableColors`, which keeps the contrast above 4.5:1. A list of all types comes from the API's answer too (`allTypes`), never from a constant.
- Color is never the only sign: show the multiplier, name or number too. Images have an `alt`.
- It must work on a phone (360 px wide): people check it while playing. Two columns start at `$wide` (900 px).
- A visible focus on everything that can be used; on navy set `--focus-color` to yellow. Animations stop with reduced motion (global rule).

## Tests (Vitest)

- `<file>.spec.ts` next to the file. Names say the behavior: `it('shows "-" for a multiplier without types')`.
- Import the standalone component; provide what it injects (`provideHttpClient()`, `provideHttpClientTesting()`, `provideRouter([...])`). Set inputs with `fixture.componentRef.setInput` and wait with `await fixture.whenStable()`. Don't hide errors with `NO_ERRORS_SCHEMA`.
- Services: `HttpTestingController`; check the URL and what comes out for data, empty, 404 and 500. Debounce: `vi.useFakeTimers()` with `vi.advanceTimersByTime(300)`. `fakeAsync` needs zone.js and doesn't work.
- Example data has the real shape of an API answer, nulls included: use `src/app/testing/pokemon-examples.ts`.
- Tests never call the real API.
- "Should create" alone isn't coverage.

---

# Decisions

Choices future work must follow. Don't reopen them silently: propose a change in the report, and once the owner accepts, update the entry.

*Written down from the code, the README and the owner's notes when the harness was created. Reasons marked (inferred) still need the owner's confirmation.*

**D1. PokemonBasics is the only source of data.** No calls to PokeAPI, no game data in the code. *Why:* that is what the owner built it for. The name of Spiritomb on the home screen is a text the owner chose, not an exception for game data; its image comes from the API.

**D2. The API calculates, the app displays.** Multipliers, and later threats and recommendations, are worked out in PokemonBasics. *Why:* its vision is to give each project data that needs "no further analysis on their side". *(Inferred for recommendations: confirm it in the first contract about them.)*

**D3. The URL says which Pokemon is shown, by name.** *Why:* pages can be shared; names are the API's public key, its ids change with every crawl.

**D4. The current Angular, the way `ng new` sets it up.** Since 2026-12-31: Angular 22 with standalone components, signals, zoneless, the esbuild builder and Vitest. *Why:* the owner asked for the newest standard, to make the new UI easier. Files keep their kind as a suffix (`.component.ts`), and `angular.json` makes `ng generate` do the same. The state in services is still RxJS. Another UI library is a contract of its own.

**D5. No accounts, storage or backend here.** *(Inferred)*

**D6. It runs as a Docker image with nginx on the home server.** The browser reaches the API through `/api` on the same address, so production needs no CORS.
