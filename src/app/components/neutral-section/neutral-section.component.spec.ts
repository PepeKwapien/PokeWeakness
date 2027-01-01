import { TestBed } from '@angular/core/testing';
import { spiritomb, typeExamples } from 'src/app/testing/pokemon-examples';

import { NeutralSectionComponent } from './neutral-section.component';

describe('NeutralSectionComponent', () => {
    const show = async (types: unknown) => {
        const fixture = TestBed.createComponent(NeutralSectionComponent);
        fixture.componentRef.setInput('types', types);
        await fixture.whenStable();
        const element = fixture.nativeElement as HTMLElement;
        return {
            details: element.querySelector('details')!,
            summary: element.querySelector('summary')!.textContent,
            names: [...element.querySelectorAll('.badges > *')].map((entry) => entry.textContent?.trim())
        };
    };

    it('is closed and says how many types it holds', async () => {
        const { details, summary, names } = await show(spiritomb.defensiveRelations.neutral);
        expect(details.open).toBe(false);
        expect(summary).toBe('Normal damage, x1: 13 types');
        expect(names).toHaveLength(13);
        expect(names).toContain('Ghost');
    });

    it.each([
        [[], '0 types', ['None']],
        [[typeExamples['Fire']], '1 type', ['Fire']]
    ])('counts %j', async (types, count, expected) => {
        const { summary, names } = await show(types);
        expect(summary).toBe(`Normal damage, x1: ${count}`);
        expect(names).toEqual(expected);
    });
});
