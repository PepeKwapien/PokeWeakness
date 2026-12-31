import { Component, inject } from '@angular/core';
import { SearchFormComponent } from 'src/app/components/search-form/search-form.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { RoutingService } from 'src/app/services/routing/routing.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-landing-page',
    imports: [SearchFormComponent],
    templateUrl: './landing-page.component.html',
    styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
    public readonly routingService = inject(RoutingService);
    private readonly pokemonService = inject(PokemonService);
    private readonly searchService = inject(SearchService);

    public navigateToLandingPage() {
        this.searchService.pokemonFormControl.patchValue('');
        this.searchService.resetSuggestions();
        this.pokemonService.pokemonNameSubject$.next('');
        this.pokemonService.pokemonGeneralInformationSubject$.next(undefined);
        this.routingService.navigateToLandingPage();
    }
}
