import { Component, input } from '@angular/core';
import { TypeBadgeComponent } from 'src/app/components/type-badge/type-badge.component';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

/** The types that do normal damage: folded away, because they are the least useful answer. */
@Component({
    selector: 'app-neutral-section',
    imports: [TypeBadgeComponent],
    templateUrl: './neutral-section.component.html',
    styleUrl: './neutral-section.component.scss'
})
export class NeutralSectionComponent {
    public readonly types = input.required<PokemonType[]>();
}
