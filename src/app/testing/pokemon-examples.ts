import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';
import { EvolutionMember } from 'src/app/interfaces/evolution-member.interface';
import { PokemonForm } from 'src/app/interfaces/pokemon-form.interface';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

// Answers of the API, for tests only. The app itself gets its types from the API (D1).

export const typeExamples: Record<string, PokemonType> = Object.fromEntries(
    [
        ['Normal', '#A8A77A'],
        ['Fire', '#EE8130'],
        ['Water', '#6390F0'],
        ['Electric', '#F7D02C'],
        ['Grass', '#7AC74C'],
        ['Ice', '#96D9D6'],
        ['Fighting', '#C22E28'],
        ['Poison', '#A33EA1'],
        ['Ground', '#E2BF65'],
        ['Flying', '#A98FF3'],
        ['Psychic', '#F95587'],
        ['Bug', '#A6B91A'],
        ['Rock', '#B6A136'],
        ['Ghost', '#735797'],
        ['Dragon', '#6F35FC'],
        ['Dark', '#705746'],
        ['Steel', '#B7B7CE'],
        ['Fairy', '#D685AD']
    ].map(([name, color]) => [name, { name, color }])
);
export const allTypeExamples = Object.values(typeExamples);

type Groups = Partial<Record<Exclude<keyof PokemonDefensiveCharacteristics, 'neutral'>, string[]>>;

/** The types that aren't named are neutral, so all 18 are there as in the API's answer. */
export function createRelations(groups: Groups): PokemonDefensiveCharacteristics {
    const named = Object.values(groups).flat();
    const toTypes = (names: string[] = []) => names.map((name) => typeExamples[name]);
    return {
        no: toTypes(groups.no),
        quarter: toTypes(groups.quarter),
        half: toTypes(groups.half),
        neutral: allTypeExamples.filter((type) => !named.includes(type.name)),
        double: toTypes(groups.double),
        quadruple: toTypes(groups.quadruple)
    };
}

const withRelations = (type: PokemonType) => ({
    ...type,
    noTo: [],
    noFrom: [],
    halfTo: [],
    halfFrom: [],
    doubleTo: [],
    doubleFrom: []
});

const rotomForms: PokemonForm[] = [
    { name: 'Rotom', image: 'https://sprites.example/479.png' },
    { name: 'Rotom Fan', image: 'https://sprites.example/10011.png' },
    { name: 'Rotom Frost', image: 'https://sprites.example/10010.png' },
    { name: 'Rotom Heat', image: 'https://sprites.example/10008.png' },
    { name: 'Rotom Mow', image: 'https://sprites.example/10012.png' },
    { name: 'Rotom Wash', image: 'https://sprites.example/10009.png' }
];

const member = (name: string, id: number, evolvesInto: EvolutionMember[] = []): EvolutionMember => ({
    name,
    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    evolvesInto
});

// The same answer as in the tests of PokemonBasics
export const silcoonFamily: EvolutionMember = member('Wurmple', 265, [
    member('Silcoon', 266, [member('Beautifly', 267)]),
    member('Cascoon', 268, [member('Dustox', 269)])
]);
export const gyaradosFamily: EvolutionMember = member('Magikarp', 129, [member('Gyarados', 130)]);
export const charizardFamily: EvolutionMember = member('Charmander', 4, [member('Charmeleon', 5, [member('Charizard', 6)])]);
export const raichuFamily: EvolutionMember = member('Pichu', 172, [
    member('Pikachu', 25, [member('Raichu', 26), member('Raichu Alola', 10100)])
]);
export const applinFamily: EvolutionMember = member('Applin', 840, [
    member('Flapple', 841),
    member('Appletun', 842),
    member('Dipplin', 1011, [member('Hydrapple', 1019)])
]);
export const wormadamFamily: EvolutionMember = member('Burmy', 412, [
    member('Wormadam Plant', 413),
    member('Wormadam Sandy', 10004),
    member('Wormadam Trash', 10005),
    member('Mothim', 414)
]);
export const eeveeFamily: EvolutionMember = member('Eevee', 133, [
    member('Vaporeon', 134),
    member('Jolteon', 135),
    member('Flareon', 136),
    member('Espeon', 196),
    member('Umbreon', 197),
    member('Leafeon', 470),
    member('Glaceon', 471),
    member('Sylveon', 700)
]);

export const rotomWash = {
    name: 'Rotom Wash',
    image: 'https://sprites.example/10009.png',
    number: 479,
    hp: 50,
    attack: 65,
    specialAttack: 105,
    defense: 107,
    specialDefense: 107,
    speed: 86,
    abilities: [
        {
            name: 'Levitate',
            effect:
                'This Pokémon is immune to Ground-type moves, Spikes, Toxic Spikes, and Arena Trap.\n\n' +
                'This ability is disabled during Gravity or Ingrain, or while holding an Iron Ball.  ' +
                'This ability is not disabled during Roost.'
        }
    ],
    defensiveRelations: createRelations({
        quarter: ['Steel'],
        half: ['Fire', 'Water', 'Ice', 'Flying'],
        double: ['Grass', 'Ground']
    }),
    primaryType: withRelations(typeExamples['Electric']),
    secondaryType: withRelations(typeExamples['Water']),
    forms: rotomForms,
    evolutionFamily: null
};

export const spiritomb = {
    name: 'Spiritomb',
    image: 'https://sprites.example/442.png',
    number: 442,
    hp: 50,
    attack: 92,
    specialAttack: 92,
    defense: 108,
    specialDefense: 108,
    speed: 35,
    abilities: [
        { name: 'Pressure', effect: 'Moves targetting this Pokémon use one extra PP.' },
        { name: 'Infiltrator', effect: "This Pokémon's moves ignore light screen, reflect, and safeguard." }
    ],
    defensiveRelations: createRelations({ no: ['Normal', 'Fighting', 'Psychic'], half: ['Poison'], double: ['Fairy'] }),
    primaryType: withRelations(typeExamples['Ghost']),
    secondaryType: withRelations(typeExamples['Dark']),
    forms: [] as PokemonForm[],
    evolutionFamily: null
};

export const gyarados = {
    name: 'Gyarados',
    image: 'https://sprites.example/130.png',
    number: 130,
    hp: 95,
    attack: 125,
    specialAttack: 60,
    defense: 79,
    specialDefense: 100,
    speed: 81,
    abilities: [
        { name: 'Intimidate', effect: "When this Pokémon enters battle, the opponent's Attack is lowered by one stage." }
    ],
    defensiveRelations: createRelations({
        no: ['Ground'],
        half: ['Fire', 'Water', 'Fighting', 'Bug', 'Steel'],
        double: ['Rock'],
        quadruple: ['Electric']
    }),
    primaryType: withRelations(typeExamples['Water']),
    secondaryType: withRelations(typeExamples['Flying']),
    forms: [
        { name: 'Gyarados', image: 'https://sprites.example/130.png' },
        { name: 'Gyarados Mega', image: 'https://sprites.example/10041.png' }
    ],
    evolutionFamily: gyaradosFamily
};

export const pikachu = {
    name: 'Pikachu',
    image: 'https://sprites.example/25.png',
    number: 25,
    hp: 35,
    attack: 55,
    specialAttack: 50,
    defense: 40,
    specialDefense: 50,
    speed: 90,
    abilities: [{ name: 'Static', effect: 'Whenever a move makes contact with this Pokémon, its user may be paralyzed.' }],
    defensiveRelations: createRelations({ half: ['Electric', 'Flying', 'Steel'], double: ['Ground'] }),
    primaryType: withRelations(typeExamples['Electric']),
    secondaryType: null,
    forms: [
        { name: 'Pikachu', image: 'https://sprites.example/25.png' },
        { name: 'Pikachu Gmax', image: 'https://sprites.example/10199.png' },
        { name: 'Pikachu Starter', image: 'https://sprites.example/10158.png' }
    ],
    evolutionFamily: raichuFamily
};

// The same answer as in the tests of PokemonBasics
export const charizardForms: PokemonForm[] = [
    { name: 'Charizard', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png' },
    { name: 'Charizard Mega X', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10034.png' },
    { name: 'Charizard Mega Y', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10035.png' },
    { name: 'Charizard Gmax', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10196.png' }
];

export const charizard = {
    name: 'Charizard',
    image: charizardForms[0].image,
    number: 6,
    hp: 78,
    attack: 84,
    specialAttack: 109,
    defense: 78,
    specialDefense: 85,
    speed: 100,
    abilities: [
        {
            name: 'Blaze',
            effect: 'When this Pokémon has 1/3 or less of its HP remaining, its fire-type moves inflict 1.5× damage.'
        }
    ],
    defensiveRelations: createRelations({
        no: ['Ground'],
        quarter: ['Grass', 'Bug'],
        half: ['Fire', 'Fighting', 'Steel', 'Fairy'],
        double: ['Water', 'Electric'],
        quadruple: ['Rock']
    }),
    primaryType: withRelations(typeExamples['Fire']),
    secondaryType: withRelations(typeExamples['Flying']),
    forms: charizardForms,
    evolutionFamily: charizardFamily
};

export const charizardMegaX = {
    name: 'Charizard Mega X',
    image: charizardForms[1].image,
    number: 6,
    hp: 78,
    attack: 130,
    specialAttack: 130,
    defense: 111,
    specialDefense: 85,
    speed: 100,
    abilities: [{ name: 'Tough Claws', effect: 'Strengthens moves that make contact to 1.33× their power.' }],
    defensiveRelations: createRelations({
        quarter: ['Fire', 'Grass'],
        half: ['Electric', 'Bug', 'Steel'],
        double: ['Ground', 'Rock', 'Dragon']
    }),
    primaryType: withRelations(typeExamples['Fire']),
    secondaryType: withRelations(typeExamples['Dragon']),
    forms: charizardForms,
    evolutionFamily: charizardFamily
};

export const magikarp = {
    name: 'Magikarp',
    image: gyaradosFamily.image,
    number: 129,
    hp: 20,
    attack: 10,
    specialAttack: 15,
    defense: 55,
    specialDefense: 20,
    speed: 80,
    abilities: [{ name: 'Swift Swim', effect: "This Pokémon's Speed is doubled during rain." }],
    defensiveRelations: createRelations({ half: ['Fire', 'Water', 'Ice', 'Steel'], double: ['Electric', 'Grass'] }),
    primaryType: withRelations(typeExamples['Water']),
    secondaryType: null,
    forms: [] as PokemonForm[],
    evolutionFamily: gyaradosFamily
};

/** Made up: everything that can be missing is missing. */
export const pokemonWithoutData = {
    name: 'Mystery',
    image: null,
    number: null,
    hp: 41,
    attack: 42,
    specialAttack: 107,
    defense: 83,
    specialDefense: 108,
    speed: 255,
    abilities: [],
    defensiveRelations: createRelations({}),
    primaryType: withRelations(typeExamples['Normal']),
    secondaryType: null,
    forms: [] as PokemonForm[],
    evolutionFamily: null
};
