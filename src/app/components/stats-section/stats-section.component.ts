import { Component, computed, input } from '@angular/core';
import { ProgressBarComponent } from 'src/app/components/progress-bar/progress-bar.component';
import { PokemonStats } from 'src/app/enums/pokemon-stats.enum';
import { PokemonGeneralInformation } from 'src/app/interfaces/pokemonGeneralInformation.interface';

@Component({
    selector: 'app-stats-section',
    imports: [ProgressBarComponent],
    templateUrl: './stats-section.component.html',
    styleUrl: './stats-section.component.scss'
})
export class StatsSectionComponent {
    public readonly pokemon = input.required<PokemonGeneralInformation>();

    public readonly stats = computed(() => {
        const pokemon = this.pokemon();
        return [
            { name: PokemonStats.hp, value: pokemon.hp },
            { name: PokemonStats.attack, value: pokemon.attack },
            { name: PokemonStats.defense, value: pokemon.defense },
            { name: PokemonStats.specialAttack, value: pokemon.specialAttack },
            { name: PokemonStats.specialDefense, value: pokemon.specialDefense },
            { name: PokemonStats.speed, value: pokemon.speed }
        ];
    });
}
