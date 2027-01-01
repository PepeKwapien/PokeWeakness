import { PokemonGeneralInformation } from './pokemonGeneralInformation.interface';

/** What the page of the selected Pokemon shows. One value, so a page can't mix two Pokemon. */
export type PokemonState =
    | { status: 'loading'; name: string }
    | { status: 'loaded'; name: string; pokemon: PokemonGeneralInformation }
    | { status: 'failed'; name: string };
