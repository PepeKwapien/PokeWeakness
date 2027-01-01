import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';
import { PokemonImageComponent } from 'src/app/components/pokemon-image/pokemon-image.component';
import { SearchFormComponent } from 'src/app/components/search-form/search-form.component';
import { featuredPokemonName } from 'src/app/constants/featured-pokemon.const';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-home-page',
    imports: [PokeballComponent, PokemonImageComponent, RouterLink, SearchFormComponent],
    templateUrl: './home-page.component.html',
    styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
    public readonly featuredPokemonName = featuredPokemonName;
    /** Null while loading and after an error: a Pokeball keeps its place, so nothing moves when it arrives. */
    public readonly featuredImage = toSignal(
        inject(PokemonService)
            .getPokemonGeneralInformation(featuredPokemonName)
            .pipe(
                map((pokemon) => pokemon.image),
                catchError(() => of(null))
            ),
        { initialValue: null }
    );

    constructor() {
        inject(SearchService).setPhrase('');
    }
}
