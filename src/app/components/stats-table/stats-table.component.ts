import { Component, computed, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ProgressBarComponent } from 'src/app/components/progress-bar/progress-bar.component';
import { statTableFields } from 'src/app/constants/table-fields/stat-table-fields.const';
import { PokemonStats } from 'src/app/enums/pokemon-stats.enum';
import { DisplayColumnNameType } from 'src/app/helpers/display-column-names-type.helper';
import { BaseStat } from 'src/app/interfaces/base-stat.interface';
import { PokemonGeneralInformation } from 'src/app/interfaces/pokemonGeneralInformation.interface';

@Component({
    selector: 'app-stats-table',
    imports: [MatTableModule, ProgressBarComponent],
    templateUrl: './stats-table.component.html',
    styleUrl: './stats-table.component.scss'
})
export class StatsTableComponent {
    public readonly pokemonGeneralInformation = input.required<PokemonGeneralInformation>();

    public readonly dataSource = computed<BaseStat[]>(() => {
        const pokemon = this.pokemonGeneralInformation();
        return [
            { stat: PokemonStats.hp, value: pokemon.hp },
            { stat: PokemonStats.attack, value: pokemon.attack },
            { stat: PokemonStats.defense, value: pokemon.defense },
            { stat: PokemonStats.specialAttack, value: pokemon.specialAttack },
            { stat: PokemonStats.specialDefense, value: pokemon.specialDefense },
            { stat: PokemonStats.speed, value: pokemon.speed }
        ];
    });
    public displayColumns: string[] = statTableFields;
    public displayColumnNames: DisplayColumnNameType<typeof this.displayColumns> = { stat: 'Stat', value: 'Value' };
}
