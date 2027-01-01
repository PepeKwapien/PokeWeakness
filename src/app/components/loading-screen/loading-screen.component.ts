import { Component, input } from '@angular/core';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';

@Component({
    selector: 'app-loading-screen',
    imports: [PokeballComponent],
    templateUrl: './loading-screen.component.html'
})
export class LoadingScreenComponent {
    public readonly pokemonName = input.required<string>();
}
