import { ComponentFixture, TestBed } from '@angular/core/testing';
import { allTypeExamples } from 'src/app/testing/pokemon-examples';

import { AbilityCardComponent } from './ability-card.component';

describe('AbilityCardComponent', () => {
    let fixture: ComponentFixture<AbilityCardComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const text = () => element().querySelector('.effect')?.textContent;
    const highlighted = () => [...element().querySelectorAll('strong')].map((name) => name.textContent);
    const toggle = () => element().querySelector('button');

    const show = async (effect: string) => {
        fixture = TestBed.createComponent(AbilityCardComponent);
        fixture.componentRef.setInput('ability', { name: 'Levitate', effect });
        fixture.componentRef.setInput('types', allTypeExamples);
        await fixture.whenStable();
    };

    const filler = 'It does many other things that are not important here. ';

    it('shows the name and the unchanged text, and highlights names of types', async () => {
        const effect = 'This Pokémon is immune to Ground-type moves.\n\nNotice the price of <b>fire</b> in the background.  End.';
        await show(effect);
        expect(element().querySelector('h3')?.textContent).toBe('Levitate');
        expect(text()).toBe(effect);
        expect(highlighted()).toEqual(['Ground', 'fire']);
        expect(element().querySelector('strong')?.style.backgroundColor).toBe('rgb(226, 191, 101)');
        expect(toggle()).toBeNull();
    });

    it('shortens a long text until "Show more" is used', async () => {
        const effect = `First sentence. ${filler.repeat(12)}Last sentence.`;
        await show(effect);
        expect(text()).toContain('First sentence.');
        expect(text()).toMatch(/ …$/);
        expect(text()).not.toContain('Last sentence.');
        expect(toggle()?.textContent).toContain('Show more');
        expect(toggle()?.getAttribute('aria-expanded')).toBe('false');

        toggle()?.click();
        await fixture.whenStable();
        expect(text()).toBe(effect);
        expect(toggle()?.textContent).toContain('Show less');
        expect(toggle()?.getAttribute('aria-expanded')).toBe('true');

        toggle()?.click();
        await fixture.whenStable();
        expect(text()).not.toContain('Last sentence.');
    });

    it('never hides the name of a type', async () => {
        await show(`${filler.repeat(12)}It is immune to Fire. ${filler.repeat(4)}`);
        expect(highlighted()).toEqual(['Fire']);
        expect(toggle()).not.toBeNull();
    });

    it.each(['', '-', ' '])('says so when the text is missing ("%s")', async (effect) => {
        await show(effect);
        expect(text()).toBeUndefined();
        expect(element().textContent).toContain('No description available');
    });

    it('can be focused', async () => {
        await show('Text');
        document.body.append(element());
        fixture.componentInstance.focus();
        expect(document.activeElement?.textContent).toContain('Levitate');
        element().remove();
    });
});
