import { Component, computed, input } from '@angular/core';
import { TypeBadgeComponent } from 'src/app/components/type-badge/type-badge.component';
import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';

/** The types that do little or no damage, the worst first. */
@Component({
    selector: 'app-avoid-section',
    imports: [TypeBadgeComponent],
    templateUrl: './avoid-section.component.html',
    styleUrl: './avoid-section.component.scss'
})
export class AvoidSectionComponent {
    public readonly relations = input.required<PokemonDefensiveCharacteristics>();

    public readonly groups = computed(() => [
        { multiplier: 'x0', cssClass: 'none', types: this.relations().no },
        { multiplier: 'x0.25', cssClass: 'quarter', types: this.relations().quarter },
        { multiplier: 'x0.5', cssClass: 'half', types: this.relations().half }
    ]);
}
