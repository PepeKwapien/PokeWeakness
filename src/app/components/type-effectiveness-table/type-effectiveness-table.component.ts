import { Component, computed, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { TypeBoxComponent } from 'src/app/components/type-box/type-box.component';
import { typeEffectivenessTableFields } from 'src/app/constants/table-fields/type-effectiveness-table-fields.const';
import { DisplayColumnNameType } from 'src/app/helpers/display-column-names-type.helper';
import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';
import { TypesEffects } from 'src/app/interfaces/typesEffects.interface';

@Component({
    selector: 'app-type-effectiveness-table',
    imports: [MatTableModule, TypeBoxComponent],
    templateUrl: './type-effectiveness-table.component.html',
    styleUrl: './type-effectiveness-table.component.scss'
})
export class TypeEffectivenessTableComponent {
    public readonly pokemonDefensiveCharacteristics = input.required<PokemonDefensiveCharacteristics>();

    public readonly dataSource = computed<TypesEffects[]>(() => {
        const relations = this.pokemonDefensiveCharacteristics();
        return [
            { multiplier: 4, types: relations.quadruple },
            { multiplier: 2, types: relations.double },
            { multiplier: 1, types: relations.neutral },
            { multiplier: 0.5, types: relations.half },
            { multiplier: 0.25, types: relations.quarter },
            { multiplier: 0, types: relations.no }
        ];
    });
    public displayColumns: string[] = typeEffectivenessTableFields;
    public displayColumnNames: DisplayColumnNameType<typeof this.displayColumns> = { multiplier: 'Multiplier', types: 'Types' };
}
