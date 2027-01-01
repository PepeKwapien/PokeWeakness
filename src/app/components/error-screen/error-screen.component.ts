import { Component, input, output } from '@angular/core';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';

@Component({
    selector: 'app-error-screen',
    imports: [PokeballComponent],
    templateUrl: './error-screen.component.html',
    styleUrl: './error-screen.component.scss'
})
export class ErrorScreenComponent {
    public readonly pokemonName = input.required<string>();
    public readonly retry = output<void>();
}
