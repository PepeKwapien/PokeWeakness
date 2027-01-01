import { Component, computed, input } from '@angular/core';
import { typeIcons } from 'src/app/constants/type-icons.const';

/** Decoration next to the name of a type, in the color of the text around it. */
@Component({
    selector: 'app-type-icon',
    templateUrl: './type-icon.component.html',
    styleUrl: './type-icon.component.scss'
})
export class TypeIconComponent {
    public readonly typeName = input.required<string>();

    public readonly icon = computed(() => typeIcons.get(this.typeName().toLowerCase()));
}
