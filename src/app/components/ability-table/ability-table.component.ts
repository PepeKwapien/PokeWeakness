import { Component, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { abilityTableFields } from 'src/app/constants/table-fields/ability-table-fields.const';
import { TypeHighlightDirective } from 'src/app/directives/type-highlight.directive';
import { DisplayColumnNameType } from 'src/app/helpers/display-column-names-type.helper';
import { Ability } from 'src/app/interfaces/ability.interface';

@Component({
    selector: 'app-ability-table',
    imports: [MatTableModule, TypeHighlightDirective],
    templateUrl: './ability-table.component.html',
    styleUrl: './ability-table.component.scss'
})
export class AbilityTableComponent {
    public readonly dataSource = input<Ability[]>([]);
    public displayColumns: string[] = abilityTableFields;
    public displayColumnNames: DisplayColumnNameType<typeof this.displayColumns> = { name: 'Name', effect: 'Effect' };
}
