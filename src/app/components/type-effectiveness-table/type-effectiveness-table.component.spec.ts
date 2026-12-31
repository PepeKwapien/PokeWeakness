import { TestBed } from '@angular/core/testing';

import { TypeEffectivenessTableComponent } from './type-effectiveness-table.component';

describe('TypeEffectivenessTableComponent', () => {
    it('shows the types next to their multiplier, and "-" for a multiplier without types', async () => {
        const type = (name: string) => ({ name, color: 'black' });
        const fixture = TestBed.createComponent(TypeEffectivenessTableComponent);
        fixture.componentRef.setInput('pokemonDefensiveCharacteristics', {
            quadruple: [type('rock')],
            double: [type('water'), type('electric')],
            neutral: [type('normal')],
            half: [type('fire')],
            quarter: [],
            no: [type('ground')]
        });
        await fixture.whenStable();
        const rows = [...fixture.nativeElement.querySelectorAll('tr[mat-row]')].map((row: HTMLElement) =>
            [...row.querySelectorAll('p, td:first-child')].map((element) => element.textContent?.trim())
        );
        expect(rows).toEqual([
            ['x4', 'rock'],
            ['x2', 'water', 'electric'],
            ['x1', 'normal'],
            ['x0.5', 'fire'],
            ['x0.25', '-'],
            ['x0', 'ground']
        ]);
    });
});
