import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

export interface TextPart {
    text: string;
    /** Set when the text is the name of this type. */
    type?: PokemonType;
}

/** Every type: together the six groups hold each of them once. */
export function allTypes(relations: PokemonDefensiveCharacteristics): PokemonType[] {
    const { no, quarter, half, neutral, double, quadruple } = relations;
    return [...no, ...quarter, ...half, ...neutral, ...double, ...quadruple];
}

/** Splits a text into names of types (whole words, in any case) and what is between them. The parts together are the same text. */
export function splitByTypeNames(text: string, types: PokemonType[]): TextPart[] {
    if (types.length === 0) {
        return [{ text }];
    }
    const typesByName = new Map(types.map((type) => [type.name.toLowerCase(), type]));
    const names = types.map((type) => type.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    // A group in the pattern keeps the names in the result of split
    const wholeNames = new RegExp(`(?<![\\p{L}\\p{N}])(${names})(?![\\p{L}\\p{N}])`, 'giu');
    return text
        .split(wholeNames)
        .map((part, index) => (index % 2 === 1 ? { text: part, type: typesByName.get(part.toLowerCase()) } : { text: part }))
        .filter((part) => part.text !== '');
}

export function mentionsType(text: string, type: PokemonType): boolean {
    return splitByTypeNames(text, [type]).some((part) => part.type !== undefined);
}
