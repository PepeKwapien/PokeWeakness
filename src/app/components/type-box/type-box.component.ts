import { Component, input } from '@angular/core';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

@Component({
    selector: 'app-type-box',
    templateUrl: './type-box.component.html',
    styleUrl: './type-box.component.scss'
})
export class TypeBoxComponent {
    public readonly primaryType = input<PokemonType>({ name: 'Death', color: 'black' });
    public readonly secondaryType = input<PokemonType>();
}
