import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonImageComponent } from 'src/app/components/pokemon-image/pokemon-image.component';
import { EvolutionMember } from 'src/app/interfaces/evolution-member.interface';

/**
 * A link to one Pokemon of an evolution family, and a row for each Pokemon it evolves into, which are this component again.
 * `EvolutionSectionComponent` gives the columns and the size.
 */
@Component({
    selector: 'app-evolution-member',
    imports: [PokemonImageComponent, RouterLink],
    templateUrl: './evolution-member.component.html',
    styleUrl: './evolution-member.component.scss'
})
export class EvolutionMemberComponent {
    public readonly member = input.required<EvolutionMember>();
    /** The name of the Pokemon whose page is open. */
    public readonly currentName = input.required<string>();
}
