import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SearchInputComponent } from 'src/app/components/search-input/search-input.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { RoutingService } from 'src/app/services/routing/routing.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-search-form',
    imports: [AsyncPipe, SearchInputComponent],
    templateUrl: './search-form.component.html'
})
export class SearchFormComponent {
    public readonly searchService = inject(SearchService);
    private readonly pokemonService = inject(PokemonService);
    private readonly routingService = inject(RoutingService);

    public openPokemon(name: string) {
        this.searchService.setPhrase(name);
        if (this.pokemonService.hasFailed(name)) {
            // Its address is already open, so navigating to it would do nothing
            this.pokemonService.load(name);
        } else {
            this.routingService.navigateToPokemonPage(name);
        }
    }
}
