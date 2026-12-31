import { Component, input, model, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { SpinnerComponent } from 'src/app/components/spinner/spinner.component';
import { PokemonSearchOption } from 'src/app/interfaces/pokemonSearchOption.interface';

@Component({
    selector: 'app-search-input',
    imports: [MatAutocompleteModule, MatInputModule, ReactiveFormsModule, SpinnerComponent],
    templateUrl: './search-input.component.html',
    styleUrl: './search-input.component.scss'
})
export class SearchInputComponent {
    public readonly label = input('Search Pokemon');
    public readonly inputControl = input(new FormControl(''));
    // A model, because choosing "nothing found" clears the options until the next search
    public readonly searchOptions = model<PokemonSearchOption[] | null>(null);
    public readonly formLoading = input(false);
    public readonly pokemonName = output<string>();
}
