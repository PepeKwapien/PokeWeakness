---
id: 003
title: Show the evolution family
status: done # draft | ready | in-development | in-review | in-testing | done | blocked
---

# Show the evolution family

## Goal

The player sees which Pokemon the selected one comes from and what it evolves into, and opens any of them with one tap. In a fight against a trainer with a Charmeleon they can look ahead to Charizard, or go back when they opened the wrong stage. Regional forms show their own family: Meowth Galar leads to Perrserker, not to Persian.

## Depends on

**PokemonBasics contract 006** (not written yet): a new field `evolutionFamily` in `GET /pokemon/general/{name}`. Nothing else in the answer changes. This contract is `blocked` until 006 is `done`.

The data is already in its database (`Evolutions` since its contract 003, `AlternateForms.ChangesFrom` since 004), so 006 needs no change to the crawler and no migration.

`GET /pokemon/general/Silcoon` adds the whole family, from its first Pokemon on:

```json
"evolutionFamily": {
    "name": "Wurmple",
    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/265.png",
    "evolvesInto": [
        {
            "name": "Silcoon",
            "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/266.png",
            "evolvesInto": [
                {
                    "name": "Beautifly",
                    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/267.png",
                    "evolvesInto": []
                }
            ]
        },
        {
            "name": "Cascoon",
            "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/268.png",
            "evolvesInto": [
                {
                    "name": "Dustox",
                    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/269.png",
                    "evolvesInto": []
                }
            ]
        }
    ]
}
```

`image` can be null. `evolvesInto` is never null. The API decides what belongs to the family and its order (D2). The rules 006 needs, with 006 deciding when the two differ:

- **E1. Family:** all Pokemon linked with the requested one by evolutions, before and after it, other branches included. It is the same whichever member is requested.
- **E2. Links are between Pokemon, not species:** Meowth evolves into Persian, Meowth Galar into Perrserker, and these are two families.
- **E3. Merged:** two Pokemon are linked once, however many methods or games there are.
- **E4. Mega and Gigantamax forms** get the family of the Pokemon they change from. They aren't in it themselves.
- **E5. No family:** `evolutionFamily` is null when there is no evolution to show. This includes other forms without an evolution of their own (Pikachu Libre, Aegislash Blade): they don't get the family of their default form.
- **E6. Order of branches:** by national number, then the default Pokemon of a species before its alternate forms, then by name.

## Scope

**In scope**

- A section "Evolution" on the Pokemon page, with links to all members of the family.

**Out of scope**

- How a Pokemon evolves: levels, items, trades, conditions, games. The canvas shows "Level 20"; the owner left it for later. The answer above has room for it on each member.
- Adding megas and other forms to the family. They are in the section "Forms".
- The recommendation and the other plans on the canvas.

## Requirements

- **R1.** When `evolutionFamily` isn't null, the page has a section "Evolution" that shows every member with image and name, in the order of the API.
- **R2.** An arrow leads from each Pokemon to what it evolves into.
- **R3.** Every branch has an arrow and a row of its own. What the branches have in common is shown once.
- **R4.** Choosing a member opens its page at its own address, by click, touch or keyboard. Loading, 404, other failures, Back and Forward behave as for any other Pokemon.
- **R5.** The member whose page is open is marked as the current one, not by color alone, and also for screen readers. On the page of a mega or Gigantamax form no member is marked.
- **R6.** When `evolutionFamily` is null, there is no section, no heading and no gap.
- **R7.** On a phone the section is the last one, after the base stats. On a wide screen it is in the right column, below "Forms" and above the abilities.
- **R8.** A member without an image, or with one that can't be loaded, shows a Pokeball and its name, and can still be chosen.
- **R9.** The whole family is visible from 360 px width on, without scrolling sideways, neither the page nor the section.

## Acceptance criteria

- **AC1** (R1, R2, R5). Given Gyarados, when its page opens, then "Evolution" shows Magikarp, an arrow and Gyarados, each with its image, and Gyarados is marked as the current one.
- **AC2** (R4, R5). Given Gyarados' page, when Magikarp is chosen, then Magikarp's page opens at its own address with the same family, and Magikarp is the current one. When Back is pressed, then Gyarados' page is shown again.
- **AC3** (R1, R2). Given Charmeleon, then the section shows Charmander, Charmeleon and Charizard with an arrow between each two, and Charmeleon is the current one.
- **AC4** (R3). Given Eevee, then Eevee is shown once, and Vaporeon, Jolteon, Flareon, Espeon, Umbreon, Leafeon, Glaceon and Sylveon follow in this order, each in a row of its own with an arrow. Given Sylveon, then its page shows the same family with Sylveon as the current one.
- **AC5** (R3). Given Silcoon and the answer above, then Wurmple is shown once, one row leads over Silcoon to Beautifly and the other over Cascoon to Dustox.
- **AC6** (R3). Given Raichu, whose family branches at its second stage, then Pichu and Pikachu are shown once, and two rows lead from Pikachu to Raichu and to Raichu Alola.
- **AC7** (R3). Given Applin, whose branches have different lengths, then its rows lead to Flapple, to Appletun, and over Dipplin to Hydrapple.
- **AC8** (R1). Given Meowth Galar, then the section shows Meowth Galar and Perrserker, and not Persian. Given Meowth, then it shows Meowth and Persian.
- **AC9** (R5). Given Charizard Mega X, then the section shows Charmander, Charmeleon and Charizard, and none is marked as the current one. When Charizard is chosen, then Charizard's page opens with Charizard as the current one.
- **AC10** (R6). Given Rotom Wash, whose `evolutionFamily` is null, then there is no section "Evolution" and no heading, and the other sections stand where they did before this contract. The same goes for Pikachu Libre.
- **AC11** (R7). Given Charizard at 360 px width, then the sections are in this order: Attack with, Forms, abilities, Avoid, x1, base stats, Evolution. Given 1280 px width, then the right column has Forms, Evolution, abilities and base stats, in this order.
- **AC12** (R7). Given Magikarp, which has no forms, at 1280 px width, then "Evolution" is the first section of the right column.
- **AC13** (R8). Given a member with `image` null, and one whose image fails to load, then each shows a Pokeball and its name, without a broken image, and choosing it opens its page.
- **AC14** (R9). Given the families of Charizard, Eevee, Applin, Dudunsparce Three Segment, Darmanitan Galar Standard and Crabominable at 360 px width, then every member is fully visible, every name can be read in full and overlaps nothing, and neither the page nor the section scrolls sideways. The same at 920 and 1280 px.
- **AC15** (R4, R5). Given only the keyboard, then every member can be reached and chosen, with a visible focus, in the order of the family. A screen reader announces the section's name, each member's name, which one is current, and what evolves into what. The arrows alone aren't enough for that.
- **AC16** (R4). Given Gyarados' page, when Magikarp is chosen and the request is still running, then the loading screen is shown. Given that it fails with a 500, then the error screen is shown at Magikarp's address, and "Try again" works. Given a 404, then `/missingno` opens, and Back leads to Gyarados.

## Game rules and edge cases

Measured with PokeAPI's data in PokemonBasics on 2027-01-01, rules E1 to E6 applied to all Pokemon:

- 362 families with 889 members: 245 have two stages, 117 have three. 326 are a straight line. 36 branch: 32 into two rows, 2 into three, Wormadam's family into four, Eevee's into eight.
- No Pokemon evolves from two different ones, so every family is a tree.
- 990 of 1,351 Pokemon have the section: the 889 members, and 101 mega and Gigantamax forms. Floette Mega has none, because it changes from Floette Eternal, which doesn't evolve.

Families to check:

| Opened                                                                   | Family                                                                         |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Hitmontop                                                                | Tyrogue → Hitmonlee, Hitmonchan, Hitmontop                                     |
| Mr Mime Galar                                                            | Mime Jr → Mr Mime; Mime Jr → Mr Mime Galar → Mr Rime                           |
| Slowpoke Galar                                                           | Slowpoke Galar → Slowbro Galar, Slowking Galar                                 |
| Lycanroc Dusk                                                            | Rockruff Own Tempo → Lycanroc Dusk. The other Rockruff has a family of its own |
| Burmy                                                                    | Burmy → Wormadam Plant, Wormadam Sandy, Wormadam Trash, Mothim                 |
| Farfetchd, Corsola, Pikachu Libre, Aegislash Blade, Darmanitan Galar Zen | none                                                                           |

- Farfetchd, Corsola, Qwilfish and Basculin Red Striped really don't evolve in the games; only another form of theirs does.
- Aegislash Blade and Darmanitan Galar Zen are forms that exist only in battle. That they have no section is a gap, not a statement that they don't evolve. The player gets there through "Forms".

## Look and behavior

Canvas [PokeWeakness redesign](https://claude.ai/artifact/BxU1LEvJw8bnt1bhghvEcE) (private to the owner), row "Later", board "Pokemon page with every plan, desktop", section "Evolution". Its values, so that nobody needs to open it:

- The heading "Evolution", like the headings of the other sections, without a text on the right.
- One white card for the whole family: 1 px border `#CBD6E8`, corners 8 px, padding 14 px and 16 px. Inside, the members stand next to each other, spread over the width, with at least 8 px between them.
- Member: a link with the sprite, 96 × 96 px with sharp pixels, and the name centered below it in Figtree 16 px, weight 600, `#14213D`, not underlined.
- Arrow: a line with an open tip, 56 × 20 px, 3 px thick with round ends, `#14213D`. The text "Level 20" below it is left out.

Different from the canvas, or not on it:

- **Smaller where it is needed:** three stages don't fit at 360 px in these sizes, and Eevee's eight rows would be about 900 px high. Sprites, arrows and names may be smaller there.
- **The current member** isn't marked on the canvas. It gets the yellow `#FFCB05` with a 3 px border `#14213D`, as in "Forms".
- **The phone** board has no such section, because Rotom doesn't evolve. Its place is R7.

```
Pichu --> Pikachu --> Raichu
                  --> Raichu Alola

Eevee --> Vaporeon            Applin --> Flapple
      --> Jolteon                    --> Appletun
      --> Flareon                    --> Dipplin --> Hydrapple
      --> ... (8 rows)
```

## Preferences

- The members are links (`routerLink`). The section is a `*-section` component that gets its data through `input()` and works for any tree, also one with more stages or branches than today.
- The examples in `src/app/testing` use the answer above, the same as the tests in PokemonBasics.
- Update the harness: `features.md` (also the order of the sections), the row "Show evolutions" in the plans of `project.md`, and `map.md` if the data flow changes.
- PokemonBasics is deployed first.

## Open questions

Not blocking. The owner confirms these defaults by setting the status to `ready`:

- The current member is marked as in "Forms", although the canvas doesn't mark it.
- On a wide screen Eevee's eight rows stand above the abilities and push them down, also when they are made smaller. It is the only family with more than four rows.

## Changes

