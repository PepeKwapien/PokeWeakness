import { Component, inject } from '@angular/core';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-not-found',
    templateUrl: './not-found.component.html',
    styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
    public notFounPokemonName: string = inject(SearchService).pokemonFormControlValue;
}
