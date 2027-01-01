import { Component, computed, input } from '@angular/core';
import { TypeIconComponent } from 'src/app/components/type-icon/type-icon.component';
import { readableColors } from 'src/app/helpers/readable-colors.helper';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

@Component({
    selector: 'app-type-badge',
    imports: [TypeIconComponent],
    templateUrl: './type-badge.component.html',
    styleUrl: './type-badge.component.scss'
})
export class TypeBadgeComponent {
    public readonly type = input.required<PokemonType>();
    /** Fills the whole badge with the color of the type, instead of only the square behind the icon. */
    public readonly filled = input(false);

    public readonly colors = computed(() => readableColors(this.type().color));
}
