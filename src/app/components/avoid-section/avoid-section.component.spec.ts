import { TestBed } from '@angular/core/testing';
import { rotomWash, spiritomb } from 'src/app/testing/pokemon-examples';

import { AvoidSectionComponent } from './avoid-section.component';

describe('AvoidSectionComponent', () => {
    const show = async (relations: unknown) => {
        const fixture = TestBed.createComponent(AvoidSectionComponent);
        fixture.componentRef.setInput('relations', relations);
        await fixture.whenStable();
        return [...(fixture.nativeElement as HTMLElement).querySelectorAll('.group')].map((group) => [
            group.querySelector('.multiplier')?.textContent,
            [...group.querySelectorAll('.badges > *')].map((entry) => entry.textContent?.trim())
        ]);
    };

    it('shows the groups of Spiritomb, and "None" for the empty one', async () => {
        expect(await show(spiritomb.defensiveRelations)).toEqual([
            ['x0', ['Normal', 'Fighting', 'Psychic']],
            ['x0.25', ['None']],
            ['x0.5', ['Poison']]
        ]);
    });

    it('shows the groups of Rotom Wash', async () => {
        expect(await show(rotomWash.defensiveRelations)).toEqual([
            ['x0', ['None']],
            ['x0.25', ['Steel']],
            ['x0.5', ['Fire', 'Water', 'Ice', 'Flying']]
        ]);
    });
});
