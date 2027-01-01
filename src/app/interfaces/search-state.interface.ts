import { PokemonSearchOption } from './pokemonSearchOption.interface';

export interface SearchState {
    /** Null before the first search and after a failed one, empty when nothing was found. */
    options: PokemonSearchOption[] | null;
    searching: boolean;
    failed: boolean;
}
