# Project

**PokeWeakness** quickly shows information about a Pokemon, to hint at what to attack it with in the game in order to win. It uses the owner's own project PokemonBasics, which has its own Pokemon database and serves it through its own API.

## Vision

- Answer "what do I use against this Pokemon?" in seconds, in the middle of a fight, for beginners and for those who have played for 15 years and still forget what works on Spiritomb.
- Warn of traps: attacks that look good on paper, but meet a tricky ability that negates or lowers damage of that type.
- Warn of moves with which the Pokemon can counter entire types of enemies, offensively or defensively.

## Plans

What the owner wants next, in no fixed order, and what the API has for it (as of 2026-12-31; check `../PokemonBasics/.harness/features.md`).

| Plan | Data |
| --- | --- |
| Renew the UI | Nothing new |
| Ready to use recommendations against the selected Pokemon | Type relations are served. The rules for a recommendation are still to be decided by the owner |
| Emphasize threats: abilities | Served as name and effect **text** only. Which types an ability blocks or weakens isn't in the database as data, nor is it served whether an ability is hidden |
| Emphasize threats: tricky moves it can learn (maybe) | In the database, not served |
| Show alternate forms of the same Pokemon | In the database with their kind, not served |
| Show evolutions | In the database, not served |

Everything but the UI probably needs a contract in PokemonBasics first: [map.md](map.md#working-with-pokemonbasics).

## Priorities

When requirements or approaches conflict, decide in this order, and say so in the report. *Proposed when the harness was created; the owner may reorder them.*

1. **Right advice.** A wrong hint loses the fight and is worse than none. The main games are the source of truth, as in PokemonBasics.
2. **Clear at a glance.** The most useful answer first, on a phone too. More information must not hide it.
3. **In step with the API.** The app follows what PokemonBasics serves and asks it for what is missing, instead of working around it.
4. **Simplicity.** It is a small project: the smallest change that fully satisfies the contract wins.
5. **Looks.** It should be fun and feel like Pokemon, but never at the cost of the points above.

## Glossary

Use these terms in code, contracts and reports. Terms about the data (species, variety, alternate form, damage multiplier, …) are defined in `../PokemonBasics/.harness/project.md` and mean the same here.

| Term | Meaning |
| --- | --- |
| Selected Pokemon | The opponent: the one the player wants to beat, whose page is open |
| Player | The person using the app. "User" only in technical text |
| Effectiveness | How much damage attacks of a type do to the selected Pokemon: x4, x2, x1, x0.5, x0.25, x0 |
| Threat | Something about the selected Pokemon that spoils an obvious plan: an ability that changes the damage, or a move that beats the types good against it |
| Recommendation | A ready to use answer: what to attack with, threats considered. Doesn't exist yet |
| Suggestion | One entry in the search's list. Not a recommendation |
