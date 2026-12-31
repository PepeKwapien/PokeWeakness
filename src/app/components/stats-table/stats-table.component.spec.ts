import { TestBed } from '@angular/core/testing';

import { StatsTableComponent } from './stats-table.component';

describe('StatsTableComponent', () => {
    it('shows each stat with its own value, and follows a change of the Pokemon', async () => {
        const fixture = TestBed.createComponent(StatsTableComponent);
        const rows = () =>
            [...fixture.nativeElement.querySelectorAll('tr[mat-row]')].map((row: HTMLElement) =>
                [...row.querySelectorAll('td')].map((cell) => cell.textContent?.trim())
            );
        const stats = { hp: 1, attack: 2, defense: 3, specialAttack: 4, specialDefense: 5, speed: 6 };

        fixture.componentRef.setInput('pokemonGeneralInformation', stats);
        await fixture.whenStable();
        expect(rows()).toEqual([
            ['HP', '1'],
            ['Attack', '2'],
            ['Defense', '3'],
            ['Sp. Attack', '4'],
            ['Sp. Defense', '5'],
            ['Speed', '6']
        ]);

        fixture.componentRef.setInput('pokemonGeneralInformation', { ...stats, hp: 50 });
        await fixture.whenStable();
        expect(rows()[0]).toEqual(['HP', '50']);
    });
});
