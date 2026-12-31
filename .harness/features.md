# Features

What exists and how it behaves, and the index of contracts. Update it in every change that alters behavior.

## Contract index

| # | Contract | Status | Depends on |
| --- | --- | --- | --- |
| | *none yet* | | |

## Done

### Search
- Suggestions while typing, 300 ms after the last key: number, name and image. The matching rules are the API's (contains the text, or a similar spelling).
- A spinner in the field while a request runs. No match: "No Pokemon with similar name". A failed request: one option "There was an error" with Missingno; typing again retries.
- Clicking a suggestion opens the page of that Pokemon. Typing a name without choosing one doesn't.

### Pokemon page (`/:pokemon`)
- Opens from a suggestion or straight from the URL, so it can be shared and bookmarked. The name is also put in the search field.
- Header: image, name, type box colored with both types.
- Three panels, closed at first:
  - **Effectiveness:** the types grouped by the damage they do to it: x4, x2, x1, x0.5, x0.25, x0. An empty group shows "-". Abilities aren't taken into account.
  - **Abilities:** name and effect. Names of types in the effect are colored and underlined.
  - **Stats:** the six base stats as bars. 120 or more is a full bar; its color changes at 35%, 70% and 90%.
- A spinner while loading.

### Not found page (`/missingno`)
- Shown when loading a Pokemon fails for any reason (K4), with the name from the search field.

### Landing page (`/`)
- Large logo and tagline, animated away when a Pokemon is opened. Elsewhere a small logo leads back and clears the search and the selected Pokemon.

## Not there yet

The owner's plans, and what each needs from the API: [project.md](project.md#plans).
