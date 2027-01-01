import { TestBed } from '@angular/core/testing';
import { pikachu, pokemonWithoutData, rotomWash } from 'src/app/testing/pokemon-examples';

import { PokemonHeaderComponent } from './pokemon-header.component';

describe('PokemonHeaderComponent', () => {
    const show = async (pokemon: unknown) => {
        const fixture = TestBed.createComponent(PokemonHeaderComponent);
        fixture.componentRef.setInput('pokemon', pokemon);
        await fixture.whenStable();
        const element = fixture.nativeElement as HTMLElement;
        return {
            element,
            number: element.querySelector('.number')?.textContent,
            types: [...element.querySelectorAll('app-type-badge')].map((badge) => badge.textContent?.trim()),
            color: element.querySelector<HTMLElement>('.header')?.style.backgroundColor,
            secondColor: element.querySelector<HTMLElement>('.second-color')?.style.backgroundColor
        };
    };

    it('shows number, name, image and both types in their colors', async () => {
        const { element, number, types, color, secondColor } = await show(rotomWash);
        expect(number).toBe('#479');
        expect(element.querySelector('h1')?.textContent).toBe('Rotom Wash');
        expect(element.querySelector('img')?.alt).toBe('Image of Rotom Wash');
        expect(types).toEqual(['Electric', 'Water']);
        expect(color).toBe('rgb(247, 208, 44)');
        expect(secondColor).toBe('rgb(99, 144, 240)');
    });

    it('shows one type and one color', async () => {
        const { types, secondColor } = await show(pikachu);
        expect(types).toEqual(['Electric']);
        expect(secondColor).toBeUndefined();
    });

    it('leaves out a missing number, and shows a Pokeball for a missing image', async () => {
        const { element, number } = await show(pokemonWithoutData);
        expect(number).toBeUndefined();
        expect(element.querySelector('img')).toBeNull();
        expect(element.querySelector('[aria-label="No image available"]')).not.toBeNull();
        expect(element.textContent).not.toMatch(/null|undefined|#/);
    });
});
