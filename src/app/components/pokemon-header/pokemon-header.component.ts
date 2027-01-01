import { Component, computed, input } from '@angular/core';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';
import { PokemonImageComponent } from 'src/app/components/pokemon-image/pokemon-image.component';
import { TypeBadgeComponent } from 'src/app/components/type-badge/type-badge.component';
import { PokemonGeneralInformation } from 'src/app/interfaces/pokemonGeneralInformation.interface';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

@Component({
    selector: 'app-pokemon-header',
    imports: [PokeballComponent, PokemonImageComponent, TypeBadgeComponent],
    templateUrl: './pokemon-header.component.html',
    styleUrl: './pokemon-header.component.scss'
})
export class PokemonHeaderComponent {
    public readonly pokemon = input.required<PokemonGeneralInformation>();

    public readonly types = computed<PokemonType[]>(() => {
        const { primaryType, secondaryType } = this.pokemon();
        return secondaryType ? [primaryType, secondaryType] : [primaryType];
    });
}
