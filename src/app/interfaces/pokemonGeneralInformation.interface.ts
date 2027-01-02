import { Ability } from './ability.interface';
import { EvolutionMember } from './evolution-member.interface';
import { PokemonForm } from './pokemon-form.interface';
import { PokemonDefensiveCharacteristics } from './pokemonDefensiveCharacteristics.interface';
import { PokemonTypeCharacteristics } from './pokemonTypeCharacteristics.interface';

export interface PokemonGeneralInformation {
    name: string;
    image: string | null;
    number: number | null;
    hp: number;
    attack: number;
    specialAttack: number;
    defense: number;
    specialDefense: number;
    speed: number;
    abilities: Ability[];
    defensiveRelations: PokemonDefensiveCharacteristics;
    primaryType: PokemonTypeCharacteristics;
    secondaryType: PokemonTypeCharacteristics | null;
    /** The Pokemon to switch to, this one included. Empty when there is nothing to switch to. */
    forms: PokemonForm[];
    /** The first Pokemon of the family. Null when there is no evolution to show. */
    evolutionFamily: EvolutionMember | null;
}
