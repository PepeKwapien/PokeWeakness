---
id: 002
title: Switch between alternate forms
status: done # draft | ready | in-development | in-review | in-testing | done | blocked
---

# Switch between alternate forms

## Goal

The player faces a Mega Charizard X but opened Charizard. Its forms are on the page, in a section of their own right after "Attack with", and one tap opens the right one with its own weaknesses, abilities and stats. Forms that change nothing in the fight, such as Pikachu's caps, aren't offered, so the right one is easy to find.

## Depends on

**PokemonBasics contract 005** (`../PokemonBasics/.harness/contracts/005-serve-alternate-forms/contract.md`): a new field `forms` in `GET /pokemon/general/{name}`. Nothing else in the answer changes. This contract is `blocked` until 005 is `done`.

The data is already in its database since its contract 004 (`AlternateForms`, types, abilities, stats), so 005 needs no change to the crawler. The database must have been filled after 004.

`GET /pokemon/general/Charizard` adds:

```json
"forms": [
    { "name": "Charizard", "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png" },
    { "name": "Charizard Mega X", "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10034.png" },
    { "name": "Charizard Mega Y", "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10035.png" },
    { "name": "Charizard Gmax", "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10196.png" }
]
```

`image` can be null. The API decides what is in the list and its order (D2). In short, with 005 deciding when the two differ:

- **A1. Content:** the default Pokemon of the species and its alternate forms, the requested Pokemon included.
- **A2. Left out:** a form with the same types, the same abilities and the same six base stats as a Pokemon that comes before it in the list. The order of types and abilities doesn't matter. A Gigantamax form never causes another one to be left out.
- **A3. Never left out:** Gigantamax forms, and the requested Pokemon itself.
- **A4. Order:** the default Pokemon, then Mega, Gigantamax, Regional, Other, Totem; by name within a kind.
- **A5. Nothing to switch to:** when only the requested Pokemon is left, the list is empty, never null.

## Scope

**In scope**

- A section "Forms" on the Pokemon page, and switching between them.
- The place directly below the header stays free for the later recommendation ("Use Electric!" on the canvas). The recommendation itself is out of scope.

**Out of scope**

- Evolutions.
- Forms that aren't Pokemon of their own in the database: Arceus and Silvally per type, Unown's letters, Vivillon's patterns (idea I2 in PokemonBasics).
- The search. It still finds every form, also those the strip leaves out.
- Showing the kind, region or types of a form in the strip, or what differs between forms.
- Dynamax rules, such as doubled HP.

## Requirements

- **R1.** When `forms` isn't empty, the page has a section "Forms" with a strip of cards that shows every form in it, with image and name, in the order of the API. On a phone it stands between "Attack with" and the abilities, on a wide screen at the top of the right column, above the abilities.
- **R2.** The form whose page is open is marked as the current one, not by color alone, and also for screen readers.
- **R3.** Choosing another form opens its page at its own address, by click, touch or keyboard. Everything on the page is then about that form. Loading, 404 and other failures behave as for any other Pokemon.
- **R4.** Back returns to the form that was open before.
- **R5.** When the forms don't fit, the strip scrolls sideways and the page doesn't. The current form is visible when the page opens, and a cut-off entry shows that there is more.
- **R6.** When `forms` is empty, there is no section, no heading and no gap in its place.
- **R7.** A form without an image, or with one that can't be loaded, shows a Pokeball and its name, and can still be chosen.
- **R8.** The advice comes first: nothing stands between the header and "Attack with".

## Acceptance criteria

- **AC1** (R1, R2). Given Charizard, when its page opens, then the strip shows Charizard, Charizard Mega X, Charizard Mega Y and Charizard Gmax in this order, each with its image, and Charizard is marked as the current one.
- **AC2** (R3). Given Charizard's page, when Charizard Mega X is chosen, then the address is Charizard Mega X's, the header shows Fire and Dragon, and attack, abilities, avoid and stats are those of Charizard Mega X, which is now the current form.
- **AC3** (R4). Given Charizard, then Charizard Mega X chosen in the strip, when Back is pressed, then Charizard's page is shown with Charizard as the current form. Forward leads to Charizard Mega X again.
- **AC4** (R3). Given a link straight to the page of Charizard Mega Y, when it opens, then the strip shows the same four forms with Charizard Mega Y as the current one.
- **AC5** (R6). Given Spiritomb, whose `forms` is empty, when its page opens, then there is no section "Forms" and no heading, and the other sections stand where they did before this contract.
- **AC6** (R1). Given Pikachu Libre, which the API lists only on its own page, when its page opens, then it is in the strip as the current form, beside Pikachu, Pikachu Gmax and Pikachu Starter. When Pikachu is chosen, then Pikachu's strip doesn't have Pikachu Libre.
- **AC7** (R7). Given a form with `image` null, and one whose image fails to load, then each shows a Pokeball and its name, without a broken image, and choosing it opens its page.
- **AC8** (R5). Given Rotom Wash, the last of six forms, at 360 px width, when its page opens, then Rotom Wash is visible in the strip, the other five can be reached by scrolling the strip, and the page doesn't scroll sideways.
- **AC9** (R8). Given Rotom Wash at 360 × 740, when its page opens, then the header is followed directly by "Attack with", and both attack tiles are visible without scrolling, where they were before this contract (they ended at 492 px).
- **AC13** (R1). Given Rotom Wash at 360 px width, then the sections are in this order: Attack with, Forms, abilities, Avoid, x1, base stats. Given 1280 px width, then "Forms" is the first section of the right column, above the abilities, and the page doesn't scroll sideways.
- **AC10** (R2, R3, R5). Given only the keyboard, then every form can be reached and chosen, with a visible focus, and a focused form is scrolled into view. A screen reader announces the strip's name, each form's name and which one is current.
- **AC11** (R3). Given Charizard's page, when Charizard Gmax is chosen, then the loading screen is shown while the request runs. Given that it fails with a 500, then the error screen is shown at Charizard Gmax's address, and "Try again" works. Given a 404, then `/missingno` opens, and Back leads to Charizard.
- **AC12** (R1). Given the long names Urshifu Single Strike Gmax and Squawkabilly Green Plumage at 360 px width, then each name can be read in full and overlaps nothing.

## Game rules and edge cases

Measured with PokeAPI's data in PokemonBasics on 2027-01-01. Rules A1 to A5 applied to all species:

- Of 326 alternate forms, 97 have the same types, abilities and stats as another form of their species. 34 of these are Gigantamax and stay, because the player meets them in battle and looks for them. The other 63 are left out.
- 207 species get a strip, with at most 6 forms (Rotom, Zygarde) on the pages of the listed forms. A form that is otherwise left out adds itself on its own page.
- 17 species have forms, but none that changes the fight, so the page of their default Pokemon has no strip: Keldeo, Mimikyu, Morpeko, Koraidon, Miraidon and others.

Lists to check:

| Species    | Listed                                                             | Left out                                                                      |
| ---------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Pikachu    | Pikachu, Gmax, Starter                                             | 14 caps and costumes                                                          |
| Raticate   | Raticate, Alola                                                    | Totem Alola, the same as Alola                                                |
| Darmanitan | Standard, Galar Standard, Galar Zen, Zen                           | none                                                                          |
| Tatsugiri  | Curly, Curly Mega                                                  | Droopy, Stretchy and their megas                                              |
| Urshifu    | Single Strike, Rapid Strike Gmax, Single Strike Gmax, Rapid Strike | none. Rapid Strike stays, although its Gmax form comes before it and is equal |
| Minior     | Red Meteor, Blue                                                   | the other 12. "Blue" stands for the core of every color                       |

- "The same" means the same for this app: types, abilities and stats. Differences in moves don't count (Morpeko's Hangry mode).

## Look and behavior

- A section "Forms" of its own, as on the canvas: on a phone after "Attack with", on a wide screen at the top of the right column. Directly below the header the canvas has the recommendation ("Use Electric!"), which comes later; "Watch out for" will come between "Attack with" and "Forms" on a phone.
- The heading is "Forms", with "Weaknesses can differ" on the right, like the headings of the other sections.
- Each entry: the sprite with the full name below it, as the API gives it. No shortened names: "Mega X" would have to be guessed from the text.
- **Cards as on the canvas** [PokeWeakness redesign](https://claude.ai/artifact/BxU1LEvJw8bnt1bhghvEcE) (private to the owner), row "Later", section "Forms". Names and order of the forms are those of this contract.
  - Card: 82 px wide on a phone, 104 px on a wide screen, at least 100 px high, corners 8 px, 8 px between cards, padding 4 px and 8 px at the bottom. White with a 1 px border `#CBD6E8`.
  - Current form: yellow `#FFCB05` with a 3 px border `#14213D`.
  - Sprite 64 × 64 px with sharp pixels, the name centered below it: Figtree 14 px, weight 600, line height 1.2, `#14213D`.
  - The canvas has short names ("Wash"). Full names need more room: a card may be wider or the name take more lines, as long as AC9 and AC12 hold.
  - The strip needs a name for screen readers (AC10); the heading can be it.

```
+------------------------------+
| #479                         |
| Rotom Wash          (sprite) |
| [Electric] [Water]           |
+------------------------------+
|  (later: recommendation)     |
| Attack with                  |
| [x2 Grass]      [x2 Ground]  |
|                              |
| Forms    Weaknesses can differ
| .. (img)  (img)  [ (img)   ] |
|    Heat   Mow    [Rotom Wash]|
|                              |
| Abilities ...                |
+------------------------------+
```

## Preferences

- The entries are links (`routerLink`), and the strip is a component of its own that gets its data through `input()`.
- The examples in `src/app/testing` use the answer above, the same as the tests in PokemonBasics.
- Update the harness: `features.md`, the row "Show alternate forms" in the plans of `project.md`, and `map.md` if the data flow changes.
- PokemonBasics is deployed first: the migration of its contract 004, a crawl, then the API with 005.

## Open questions

Not blocking. The owner confirms these defaults by setting the status to `ready`:

- Every switch is a step in the history, so Back goes through the forms one by one (R4).
- Switching shows the normal loading screen and starts at the top of the page, like opening any Pokemon.
- Among equal forms the first by name stands for all of them (Minior Blue, Tatsugiri Curly).

## Changes

- 2027-01-01: A2 corrected to match R3 of PokemonBasics 005: a Gigantamax form never causes another one to be left out. Otherwise Urshifu Rapid Strike and Toxtricity Low Key would be missing. The numbers already counted them as listed.
- 2027-01-01: the cards look as on the owner's canvas ("Look and behavior"). The canvas was overlooked when the contract was written. The owner agreed during development. Requirements and criteria stay the same.
- 2027-01-01: owner's feedback after the review: "I like the canvas version more since it has its own section called forms I think and it leaves potential room for the recommendation like in canvas 'use electric'". Forms are a section of their own instead of a strip below the header. Changed: R1, R6, R8, AC5, AC9, "Look and behavior". Added: AC13.
