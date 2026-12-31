import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbilityTableComponent } from './ability-table.component';

describe('AbilityTableComponent', () => {
    let fixture: ComponentFixture<AbilityTableComponent>;
    const cells = () => [...fixture.nativeElement.querySelectorAll('td')].map((cell: HTMLElement) => cell.textContent?.trim());

    beforeEach(() => {
        fixture = TestBed.createComponent(AbilityTableComponent);
    });

    it('shows the name and effect of each ability, with types highlighted', async () => {
        fixture.componentRef.setInput('dataSource', [{ name: 'blaze', effect: 'Strengthens fire moves.' }]);
        await fixture.whenStable();
        expect(cells()).toEqual(['blaze', 'Strengthens fire moves.']);
        expect(fixture.nativeElement.querySelector('td span')?.textContent).toBe('fire');
    });

    it('shows no rows without abilities', async () => {
        await fixture.whenStable();
        expect(cells()).toEqual([]);
    });
});
