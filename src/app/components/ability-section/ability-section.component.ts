import { Component, computed, input, viewChildren } from '@angular/core';
import { AbilityCardComponent } from 'src/app/components/ability-card/ability-card.component';
import { allTypes } from 'src/app/helpers/type-mentions.helper';
import { Ability } from 'src/app/interfaces/ability.interface';
import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';

@Component({
    selector: 'app-ability-section',
    imports: [AbilityCardComponent],
    templateUrl: './ability-section.component.html'
})
export class AbilitySectionComponent {
    public readonly abilities = input.required<Ability[]>();
    public readonly relations = input.required<PokemonDefensiveCharacteristics>();

    private readonly cards = viewChildren(AbilityCardComponent);

    public readonly types = computed(() => allTypes(this.relations()));

    public focusAbility(name: string): void {
        this.cards()
            .find((card) => card.ability().name === name)
            ?.focus();
    }
}
