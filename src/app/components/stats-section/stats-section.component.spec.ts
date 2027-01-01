import { TestBed } from '@angular/core/testing';
import { pokemonWithoutData } from 'src/app/testing/pokemon-examples';

import { StatsSectionComponent } from './stats-section.component';

describe('StatsSectionComponent', () => {
    it('shows the six stats with their number and bar', async () => {
        const fixture = TestBed.createComponent(StatsSectionComponent);
        fixture.componentRef.setInput('pokemon', pokemonWithoutData);
        await fixture.whenStable();
        const element = fixture.nativeElement as HTMLElement;
        const names = [...element.querySelectorAll('dt')].map((name) => name.textContent);
        const values = [...element.querySelectorAll('.value')].map((value) => value.textContent);
        const bars = [...element.querySelectorAll('.bar')].map((bar) => bar.className);
        expect(names.map((name, index) => [name, values[index], bars[index]])).toEqual([
            ['HP', '41', 'bar weak'],
            ['Attack', '42', 'bar average'],
            ['Defense', '83', 'bar average'],
            ['Sp. Atk', '107', 'bar strong'],
            ['Sp. Def', '108', 'bar epic'],
            ['Speed', '255', 'bar epic']
        ]);
    });
});
