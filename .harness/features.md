# Features

What exists and how it behaves, and the index of contracts. Update it in every change that alters behavior.

## Contract index

| # | Contract | Status | Depends on |
| --- | --- | --- | --- |
| 001 | [Renew the UI](contracts/001-renew-ui/contract.md) | done | nothing |
| 002 | [Switch between alternate forms](contracts/002-alternate-forms/contract.md) | done | PokemonBasics 005 |
| 003 | [Show the evolution family](contracts/003-evolution-family/contract.md) | done | PokemonBasics 006 |

## Done

### Home (`/`)
- Logo, tagline, search, and a line about Spiritomb with a link to its page. Its image comes from the API; until it is loaded, and when it can't be, a Pokeball stands in its place, so nothing moves.
- Always starts with an empty search.

### Search (home, and the bar on top of every other screen)
- Suggestions while typing, 300 ms after the last key: image, name and number. The matching rules are the API's (contains the text, or a similar spelling).
- The list shows four and a half rows and scrolls; nothing is left out, and the order is the API's. It opens below the field, or above it on a screen without enough room below (home on a low window).
- A small Pokeball in the field while a request runs. No match, or a failed request: a message that can't be chosen. After a failure, typing again searches again, also for the same text.
- Choosing a suggestion by click, touch or keyboard opens its page. Typing a name without choosing one doesn't.
- The logo in the bar leads home.

### Pokemon page (`/:pokemon`)
- Opens from a suggestion or straight from the URL, so it can be shared and bookmarked. The name is also put in the search field.
- **Header:** image, number, name and types, in the colors of its types. A small Pokemon is moved down, so that it stands on the shadow.
- **Attack with:** a tile for each x4 and x2 type, x4 first. "See <ability> first" on a tile when the text of an ability contains the name of that type as a whole word; it leads to the ability. This is **not** a statement that the ability changes the damage, and no flag doesn't mean that none does.
- **Forms:** a section with a card (image and full name) for each form, when the Pokemon has forms that differ in a fight. Which ones and their order is the API's answer. The open one is yellow with a thick border (`aria-current`).
  - Each is a link to the form's own page, so every switch is a step in the history.
  - When they don't fit, the strip scrolls sideways, always with a card cut off at the edge. It starts with the open form in view, and follows the keyboard.
  - No forms: no section.
- **Evolution:** the whole family as a tree of links (image, name), the same on every member's page. Which Pokemon belong to it and their order is the API's answer; how they evolve isn't shown.
  - One row for each branch, with an arrow of its own; what the branches share is shown once. The same stage is always in the same column.
  - The open Pokemon is marked as in "Forms". On the page of a mega or Gigantamax form none is.
  - Never scrolls sideways (from 360 px). Sprites, names and arrows get smaller when the stages don't fit (96 to 48 px), and with more than four rows (only Eevee).
  - No family (`null`): no section. That can also be a battle-only form of a Pokemon that evolves (Aegislash Blade).
- **Abilities:** name and effect, with the note that the numbers don't count abilities. Names of types are highlighted, whole words only. An effect of more than 240 characters shows its first sentences and "Show more"; everything up to the last name of a type is always visible.
- **Avoid:** x0, x0.25 and x0.5, "None" for an empty group. **x1:** closed, with the number of types.
- **Base stats:** six numbers with bars. 120 or more is a full bar; its color changes at 35%, 70% and 90%.
- On a phone the order is: header, attack, forms, abilities, avoid, x1, stats, evolution. From 900 px forms, evolution, abilities and stats stand on the right.
- Missing data: a Pokeball for a missing or broken image, no number, "Abilities unknown", "No description available", "No type does extra damage".
- Loading screen while it loads. Any failure but a 404: error screen with "Try again", and the address stays.

### Not found page (`/missingno`)
- Shown only when the API answers 404. Names the Pokemon, also after a reload; opened directly it has no name.
- It replaces the failed address in the history, so Back leads to the screen before it.

## Not there yet

The owner's plans, and what each needs from the API: [project.md](project.md#plans).
