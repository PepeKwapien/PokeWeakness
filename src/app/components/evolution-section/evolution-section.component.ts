import { Component, computed, input } from '@angular/core';
import { EvolutionMemberComponent } from 'src/app/components/evolution-member/evolution-member.component';
import { EvolutionMember } from 'src/app/interfaces/evolution-member.interface';

// A family with more rows is shown smaller, so that it doesn't push everything below it off the screen
const MAX_FULL_SIZE_ROWS = 4;

/** The evolution family of a Pokemon as links, one row for each branch, with the open one marked. */
@Component({
    selector: 'app-evolution-section',
    imports: [EvolutionMemberComponent],
    templateUrl: './evolution-section.component.html',
    styleUrl: './evolution-section.component.scss'
})
export class EvolutionSectionComponent {
    /** The first Pokemon of the family. */
    public readonly family = input.required<EvolutionMember>();
    /** The name of the Pokemon whose page is open. It isn't in the family when it is a mega or Gigantamax form. */
    public readonly currentName = input.required<string>();

    public readonly stages = computed(() => countStages(this.family()));
    public readonly hasManyRows = computed(() => countRows(this.family()) > MAX_FULL_SIZE_ROWS);
}

/** The length of the longest branch. */
function countStages(member: EvolutionMember): number {
    return 1 + Math.max(0, ...member.evolvesInto.map(countStages));
}

function countRows(member: EvolutionMember): number {
    return member.evolvesInto.length === 0 ? 1 : member.evolvesInto.reduce((rows, next) => rows + countRows(next), 0);
}
