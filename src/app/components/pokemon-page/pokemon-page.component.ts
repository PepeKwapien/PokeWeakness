import { AsyncPipe } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { AbilityTableComponent } from 'src/app/components/ability-table/ability-table.component';
import { ExpansionPanelComponent } from 'src/app/components/expansion-panel/expansion-panel.component';
import { SpinnerComponent } from 'src/app/components/spinner/spinner.component';
import { StatsTableComponent } from 'src/app/components/stats-table/stats-table.component';
import { TypeBoxComponent } from 'src/app/components/type-box/type-box.component';
import { TypeEffectivenessTableComponent } from 'src/app/components/type-effectiveness-table/type-effectiveness-table.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { SearchService } from 'src/app/services/search/search.service';

@Component({
    selector: 'app-pokemon-page',
    imports: [
        AsyncPipe,
        AbilityTableComponent,
        ExpansionPanelComponent,
        SpinnerComponent,
        StatsTableComponent,
        TypeBoxComponent,
        TypeEffectivenessTableComponent
    ],
    templateUrl: './pokemon-page.component.html',
    styleUrl: './pokemon-page.component.scss'
})
export class PokemonPageComponent implements OnDestroy {
    public readonly pokemonService = inject(PokemonService);
    private readonly searchService = inject(SearchService);

    public effectivenessTitle = 'Effectiveness';
    public effectivenessDescription = 'Effects types have against it';
    public abilityTitle = 'Abilities';
    public abilityDescription = 'They can have side effects on your attacks!';
    public statTitle = 'Stats';
    public statDescription = 'Base stats of the Pokemon';

    private sub: Subscription;

    constructor() {
        this.sub = inject(ActivatedRoute).params.subscribe((params) => {
            const pokemonName: string = params['pokemon'];
            this.pokemonService.pokemonNameSubject$.next(pokemonName);
            this.searchService.pokemonFormControl.patchValue(pokemonName);
        });
    }

    ngOnDestroy(): void {
        this.sub.unsubscribe();
    }
}
