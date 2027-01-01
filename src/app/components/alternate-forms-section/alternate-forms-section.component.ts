import { Component, ElementRef, afterRenderEffect, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonImageComponent } from 'src/app/components/pokemon-image/pokemon-image.component';
import { PokemonForm } from 'src/app/interfaces/pokemon-form.interface';

/** The forms of a Pokemon as a strip of links, with the open one marked. */
@Component({
    selector: 'app-alternate-forms-section',
    imports: [PokemonImageComponent, RouterLink],
    templateUrl: './alternate-forms-section.component.html',
    styleUrl: './alternate-forms-section.component.scss'
})
export class AlternateFormsSectionComponent {
    public readonly forms = input.required<PokemonForm[]>();
    /** The name of the form whose page is open. */
    public readonly currentName = input.required<string>();

    private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

    constructor() {
        afterRenderEffect(() => {
            this.forms();
            this.currentName();
            const current = this.list().nativeElement.querySelector<HTMLElement>('[aria-current]');
            if (current) {
                this.scrollToMiddle(current);
            }
        });
    }

    /** Browsers leave a focused link that is partly visible where it is, even if most of it is cut off. */
    public onFocus(link: HTMLElement): void {
        // Only for the keyboard: between pressing and releasing a mouse button the link must stay under the pointer
        if (link.matches(':focus-visible')) {
            this.scrollToMiddle(link);
        }
    }

    // Not with scrollIntoView: it would also scroll the page, away from the header and the advice
    private scrollToMiddle(link: HTMLElement): void {
        const list = this.list().nativeElement;
        list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    }
}
