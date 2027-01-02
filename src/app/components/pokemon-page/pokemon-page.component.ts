import { AsyncPipe } from '@angular/common';
import { Component, OnDestroy, inject, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { AbilitySectionComponent } from 'src/app/components/ability-section/ability-section.component';
import { AlternateFormsSectionComponent } from 'src/app/components/alternate-forms-section/alternate-forms-section.component';
import { AttackSectionComponent } from 'src/app/components/attack-section/attack-section.component';
import { AvoidSectionComponent } from 'src/app/components/avoid-section/avoid-section.component';
import { ErrorScreenComponent } from 'src/app/components/error-screen/error-screen.component';
import { EvolutionSectionComponent } from 'src/app/components/evolution-section/evolution-section.component';
import { LoadingScreenComponent } from 'src/app/components/loading-screen/loading-screen.component';
import { NeutralSectionComponent } from 'src/app/components/neutral-section/neutral-section.component';
import { PokemonHeaderComponent } from 'src/app/components/pokemon-header/pokemon-header.component';
import { StatsSectionComponent } from 'src/app/components/stats-section/stats-section.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-pokemon-page',
    imports: [
        AsyncPipe,
        AbilitySectionComponent,
        AlternateFormsSectionComponent,
        AttackSectionComponent,
        AvoidSectionComponent,
        ErrorScreenComponent,
        EvolutionSectionComponent,
        LoadingScreenComponent,
        NeutralSectionComponent,
        PokemonHeaderComponent,
        StatsSectionComponent
    ],
    templateUrl: './pokemon-page.component.html',
    styleUrl: './pokemon-page.component.scss'
})
export class PokemonPageComponent implements OnDestroy {
    public readonly pokemonService = inject(PokemonService);
    private readonly searchService = inject(SearchService);

    private readonly abilitySection = viewChild(AbilitySectionComponent);
    private readonly routeSubscription: Subscription;

    constructor() {
        this.routeSubscription = inject(ActivatedRoute).params.subscribe((params) => {
            const pokemonName: string = params['pokemon'];
            this.searchService.setPhrase(pokemonName);
            this.pokemonService.load(pokemonName);
        });
    }

    ngOnDestroy(): void {
        this.routeSubscription.unsubscribe();
        this.pokemonService.clear();
    }

    public showAbility(name: string): void {
        this.abilitySection()?.focusAbility(name);
    }
}
