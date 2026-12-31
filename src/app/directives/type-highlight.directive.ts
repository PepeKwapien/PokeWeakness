import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';
import { allPokemonTypes } from '../constants/all-pokemon-types.const';

@Directive({
    selector: '[appTypeHighlight]'
})
export class TypeHighlightDirective implements AfterViewInit {
    private readonly el: ElementRef<HTMLElement> = inject(ElementRef);

    ngAfterViewInit() {
        const html = this.el.nativeElement.innerHTML;
        this.highlightMatchingText(html);
    }

    private highlightMatchingText(html: string) {
        let htmlAppend = html;

        for (const pokemonType of allPokemonTypes) {
            const pokemonTypeNameRegex = new RegExp(`${pokemonType.name}`, 'gi');
            const htmlWithHighlightedTypes = htmlAppend.replace(
                pokemonTypeNameRegex,
                `<span style='color:${pokemonType.color}; text-decoration:underline'>${pokemonType.name}</span>`
            );
            htmlAppend = htmlWithHighlightedTypes;
        }

        this.el.nativeElement.innerHTML = htmlAppend;
    }
}
