import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { shortenEffect } from 'src/app/helpers/shorten-effect.helper';
import { readableColors } from 'src/app/helpers/readable-colors.helper';
import { splitByTypeNames } from 'src/app/helpers/type-mentions.helper';
import { Ability } from 'src/app/interfaces/ability.interface';
import { PokemonType } from 'src/app/interfaces/pokemonType.interface';

/** What the API sends for an ability without an English text. */
const NO_EFFECT = '-';

@Component({
    selector: 'app-ability-card',
    templateUrl: './ability-card.component.html',
    styleUrl: './ability-card.component.scss'
})
export class AbilityCardComponent {
    public readonly ability = input.required<Ability>();
    /** The types to highlight in the text. */
    public readonly types = input.required<PokemonType[]>();

    private readonly card = viewChild.required<ElementRef<HTMLElement>>('card');

    public readonly isOpen = signal(false);

    public readonly hasEffect = computed(() => !['', NO_EFFECT].includes(this.ability().effect.trim()));
    private readonly shortEffect = computed(() => shortenEffect(this.ability().effect, this.types()));
    public readonly isLong = computed(() => this.shortEffect() !== this.ability().effect);
    public readonly parts = computed(() =>
        splitByTypeNames(this.isOpen() ? this.ability().effect : this.shortEffect(), this.types()).map((part) => ({
            text: part.text,
            colors: part.type && readableColors(part.type.color)
        }))
    );

    /** Scrolls to the ability and marks it. */
    public focus(): void {
        this.card().nativeElement.focus();
    }
}
