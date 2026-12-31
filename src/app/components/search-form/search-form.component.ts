import { AsyncPipe } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subscription } from 'rxjs';
import { SearchInputComponent } from 'src/app/components/search-input/search-input.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-search-form',
    imports: [AsyncPipe, SearchInputComponent],
    templateUrl: './search-form.component.html',
    styleUrl: './search-form.component.scss'
})
export class SearchFormComponent implements OnDestroy {
    public readonly searchService = inject(SearchService);
    public readonly pokemonService = inject(PokemonService);

    private _subscription: Subscription = this.searchService.pokemonFormControl.valueChanges.subscribe(() =>
        this.searchService.createSearchPhraseSubscription()
    );

    ngOnDestroy(): void {
        this._subscription.unsubscribe();
    }

    public get againstFormControl(): FormControl {
        return this.searchService.pokemonFormControl;
    }

    public notifyWithPokemonName(name: string) {
        this.pokemonService.pokemonNameSubject$.next(name);
        this.pokemonService.createPokemonGeneralSubscription();
    }
}
