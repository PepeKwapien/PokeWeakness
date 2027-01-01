import { Component, inject } from '@angular/core';
import { RoutingService } from 'src/app/services/routing/routing.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-not-found',
    templateUrl: './not-found.component.html',
    styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
    public readonly pokemonName = inject(RoutingService).getNotFoundPokemonName();

    constructor() {
        inject(SearchService).setPhrase(this.pokemonName ?? '');
    }
}
