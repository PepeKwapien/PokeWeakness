import { Component, computed, input, output } from '@angular/core';
import { TypeIconComponent } from 'src/app/components/type-icon/type-icon.component';
import { ReadableColors, readableColors } from 'src/app/helpers/readable-colors.helper';
import { mentionsType } from 'src/app/helpers/type-mentions.helper';
import { Ability } from 'src/app/interfaces/ability.interface';
import { PokemonDefensiveCharacteristics } from 'src/app/interfaces/pokemonDefensiveCharacteristics.interface';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

interface AttackTile {
    name: string;
    multiplier: number;
    colors: ReadableColors;
    /** Names of the abilities whose text mentions the type. */
    abilities: string[];
}

const QUADRUPLE_DAMAGE = 4;
const DOUBLE_DAMAGE = 2;

/** The types to attack with, the strongest first. */
@Component({
    selector: 'app-attack-section',
    imports: [TypeIconComponent],
    templateUrl: './attack-section.component.html',
    styleUrl: './attack-section.component.scss'
})
export class AttackSectionComponent {
    public readonly relations = input.required<PokemonDefensiveCharacteristics>();
    public readonly abilities = input.required<Ability[]>();
    /** The name of the ability that the player wants to read first. */
    public readonly abilityChosen = output<string>();

    public readonly tiles = computed<AttackTile[]>(() => [
        ...this.relations().quadruple.map((type) => this.createTile(type, QUADRUPLE_DAMAGE)),
        ...this.relations().double.map((type) => this.createTile(type, DOUBLE_DAMAGE))
    ]);

    private createTile(type: PokemonType, multiplier: number): AttackTile {
        const abilities = this.abilities().filter((ability) => mentionsType(ability.effect, type));
        return {
            name: type.name,
            multiplier,
            colors: readableColors(type.color),
            abilities: abilities.map((ability) => ability.name)
        };
    }
}
