import { Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';
import { PokemonImageComponent } from 'src/app/components/pokemon-image/pokemon-image.component';
import { SearchState } from 'src/app/interfaces/search-state.interface';

/** The styles of the list are in src/styles/search-list.scss, because it opens outside of this component. */
@Component({
    selector: 'app-search-input',
    imports: [MatAutocompleteModule, PokeballComponent, PokemonImageComponent, ReactiveFormsModule],
    templateUrl: './search-input.component.html',
    styleUrl: './search-input.component.scss'
})
export class SearchInputComponent {
    public readonly inputControl = input.required<FormControl<string>>();
    public readonly searchState = input.required<SearchState>();
    /** The name of the chosen suggestion. */
    public readonly pokemonName = output<string>();
}
