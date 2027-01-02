![PokeWeakness](src/assets/images/logo.png)

The one and only place for all Pokemon beginners (and not only) to learn what to do to beat other Pokemons

**Try it: [pokeweakness.kwapien.dev](https://pokeweakness.kwapien.dev/)**. It runs on my home server, so if it doesn't work, I unplugged it ¯\\\_(ツ)\_/¯

## Main goal

Everyone would like to quickly check what's effective and what's not so effective when fighting specific Pokemons in the wild or against the trainer we hate the most (looking at you GooseMaster46).

I've been playing Pokemons for more than 15 years and even I forget what's effective against Starmie or Spiritomb. Who wants to remember that anyway?

## Usage

Simply just type a name of a Pokemon you want to beat the Grimer out of and pick it from the list. You don't even have to spell it right

![Home screen with the search](docs/screenshots/home.png)

![Suggestions while typing "charizard"](docs/screenshots/search.png)

Its page tells you:

- **Attack with**: the types that do x4 and x2 damage, the best ones first
- **Avoid**: the types that do little damage or none at all
- **Forms**: megas, Gigantamax and other forms that fight differently, one click away
- **Evolution**: the whole family, with all of its branches
- **Abilities**: they can ruin a good plan and **the damage numbers don't count them**, so read them first. Names of types are highlighted
- **Base stats**: so you don't get surprised by things like Purugly's Speed (no seriously, check it, it's nuts)

![Page of Charizard Mega X: what to attack with, its forms, evolution, ability and stats](docs/screenshots/charizard-mega-x.png)

![Page of Purugly: what to attack with, what to avoid, its abilities and its Speed of 112](docs/screenshots/purugly.png)

Every Pokemon has its own address, e.g. [/purugly](https://pokeweakness.kwapien.dev/purugly), so you can bookmark it or send it to a friend in need. It works on a phone too

<img src="docs/screenshots/phone.png" alt="Page of Purugly on a phone" width="390">

## Development setup

The app is written in Angular 22. It has no data of its own: everything comes from my API, [PokemonBasics](https://github.com/PepeKwapien/PokemonBasics)

### Once per computer

1. Install Node 22.22.3+, 24.15+ or 26+
2. Set up PokemonBasics with its database: [its development setup](https://github.com/PepeKwapien/PokemonBasics#development-setup). Don't skip the development certificate, without it the browser blocks the calls to the API
3. In the root of this repository run `npm ci`

### Every day

1. Start the database and the API, in the root of PokemonBasics:

   ```
   docker compose -f docker-compose.dev.yml up -d --wait
   dotnet run --project PokemonBasics.API
   ```

2. Start the app, in the root of this repository:

   ```
   npm start
   ```

3. Open `http://localhost:4200`. Keep this port, it's the only one the API accepts calls from

### Commands

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app and reloads it after every change |
| `npm test` | Runs the tests and repeats them after every change. `npm test -- --watch=false` runs them once |
| `npm run docker` | Builds the app for the Docker image |
| `npm run build` | Production build. Its API address no longer exists, so set yours in `environment.prod.ts` first |

### Address of the API

It's `pokemonApiUrl` in `src/environments`:

| File | Address | Used by |
| --- | --- | --- |
| `environment.ts` | `https://localhost:7237` | `npm start` and the tests |
| `environment.docker.ts` | `/api`, which nginx passes on to the container of the API | the Docker image |
| `environment.prod.ts` | an old one that no longer works | `npm run build` |

### When something is wrong

| What you see | What to do |
| --- | --- |
| The search fails and Pokemon pages show an error | Check that the API works: open `https://localhost:7237/swagger`. If the browser warns about the certificate, run `dotnet dev-certs https --trust` |
| The API works, but the app still can't reach it | Open the app at exactly `http://localhost:4200` |
| The search finds nothing | The database is empty: [fill it](https://github.com/PepeKwapien/PokemonBasics#development-setup) |

## Run with Docker

Start the API first: nginx passes `/api` on to a container named `pokemon-api` and doesn't start without it. Both containers have to be in the network `pokeweakness-network`. The [compose file of the API](https://github.com/PepeKwapien/PokemonBasics/blob/main/PokemonBasics.API/docker-compose.yml) takes care of the name and the network. If your API runs under another name, change it in `nginx.conf` and build the image yourself

On an ARM computer, like my Raspberry Pi, use the published image:

```
docker compose up -d
```

The published image is for ARM only. Anywhere else build your own:

```
docker build -t pokeweakness .
docker run -d --name pokeweakness -p 4200:80 --network pokeweakness-network pokeweakness
```

Either way the app is at `http://localhost:4200`
