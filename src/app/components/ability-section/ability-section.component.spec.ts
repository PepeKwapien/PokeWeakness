import { ComponentFixture, TestBed } from '@angular/core/testing';
import { pokemonWithoutData, rotomWash, spiritomb } from 'src/app/testing/pokemon-examples';

import { AbilitySectionComponent } from './ability-section.component';

describe('AbilitySectionComponent', () => {
    let fixture: ComponentFixture<AbilitySectionComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const heading = () => element().querySelector('h2')?.textContent;
    const NOTE = 'The numbers here don’t count abilities.';

    const show = async (pokemon: typeof rotomWash | typeof spiritomb | typeof pokemonWithoutData) => {
        fixture = TestBed.createComponent(AbilitySectionComponent);
        fixture.componentRef.setInput('abilities', pokemon.abilities);
        fixture.componentRef.setInput('relations', pokemon.defensiveRelations);
        await fixture.whenStable();
    };

    it('shows one ability with the note, and highlights the types in it', async () => {
        await show(rotomWash);
        expect(heading()).toBe('Check its ability first');
        expect(element().textContent).toContain(NOTE);
        expect(element().querySelector('strong')?.textContent).toBe('Ground');
    });

    it('shows several abilities in their order', async () => {
        await show(spiritomb);
        expect(heading()).toBe('Check its abilities first');
        expect([...element().querySelectorAll('h3')].map((name) => name.textContent)).toEqual(['Pressure', 'Infiltrator']);
    });

    it('says when the abilities are unknown', async () => {
        await show(pokemonWithoutData);
        expect(element().textContent).toContain('Abilities unknown');
        expect(element().textContent).toContain(NOTE);
    });

    it('focuses the ability with the given name', async () => {
        await show(spiritomb);
        document.body.append(element());
        fixture.componentInstance.focusAbility('Infiltrator');
        expect(document.activeElement?.querySelector('h3')?.textContent).toBe('Infiltrator');
        element().remove();
    });
});
