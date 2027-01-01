import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { charizardForms } from 'src/app/testing/pokemon-examples';

import { AlternateFormsSectionComponent } from './alternate-forms-section.component';

describe('AlternateFormsSectionComponent', () => {
    let fixture: ComponentFixture<AlternateFormsSectionComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const links = () => [...element().querySelectorAll('a')];
    const nameOf = (link: HTMLElement) => link.textContent?.trim();
    const current = () => links().filter((link) => link.getAttribute('aria-current') === 'page');

    const show = async (forms: unknown, currentName: string) => {
        fixture.componentRef.setInput('forms', forms);
        fixture.componentRef.setInput('currentName', currentName);
        await fixture.whenStable();
    };

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });
        fixture = TestBed.createComponent(AlternateFormsSectionComponent);
    });

    afterEach(() => vi.restoreAllMocks());

    it('shows image and name of every form, in the order of the API', async () => {
        await show(charizardForms, 'Charizard');
        expect(links().map((link) => ({ name: nameOf(link), image: link.querySelector('img')?.src }))).toEqual(charizardForms);
        const heading = element().querySelector('h2');
        expect(heading?.textContent).toBe('Forms');
        expect(element().querySelector('nav')?.getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('marks only the form whose page is open', async () => {
        await show(charizardForms, 'Charizard Mega Y');
        expect(current().map(nameOf)).toEqual(['Charizard Mega Y']);

        await show(charizardForms, 'Charizard');
        expect(current().map(nameOf)).toEqual(['Charizard']);
    });

    it('links to the address of each form, special characters included', async () => {
        await show([...charizardForms.slice(0, 2), { name: 'a/b?c', image: null }], 'Charizard');
        expect(links().map((link) => link.getAttribute('href'))).toEqual(['/Charizard', '/Charizard%20Mega%20X', '/a%2Fb%3Fc']);
    });

    it('shows a Pokeball for a missing and for a broken image, and keeps name and link', async () => {
        await show([charizardForms[0], { name: 'Charizard Mega X', image: null }], 'Charizard');
        links()[0].querySelector('img')?.dispatchEvent(new Event('error'));
        await fixture.whenStable();
        expect(element().querySelector('img')).toBeNull();
        expect(links().every((link) => link.querySelector('app-pokeball') !== null)).toBe(true);
        expect(links().map(nameOf)).toEqual(['Charizard', 'Charizard Mega X']);
        expect(links().map((link) => link.getAttribute('href'))).toEqual(['/Charizard', '/Charizard%20Mega%20X']);
    });

    describe('with more forms than fit', () => {
        const scrolled = () => element().querySelector('ul')?.scrollLeft;
        const focus = (link: HTMLElement, byKeyboard: boolean) => {
            vi.spyOn(link, 'matches').mockImplementation((selector) => selector === ':focus-visible' && byKeyboard);
            link.dispatchEvent(new Event('focus'));
        };

        beforeEach(() => {
            // jsdom has no layout: forms of 100 px side by side, in a strip of 300 px
            vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300);
            vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
            vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockImplementation(function (this: HTMLElement) {
                return links().indexOf(this as HTMLAnchorElement) * 100;
            });
        });

        it('scrolls the open form to the middle, also when another one opens', async () => {
            await show(charizardForms, 'Charizard Gmax');
            expect(scrolled()).toBe(200);

            await show(charizardForms, 'Charizard Mega Y');
            expect(scrolled()).toBe(100);
        });

        it('scrolls to a form focused with the keyboard, but stays still under the mouse', async () => {
            await show(charizardForms, 'Charizard Mega Y');
            focus(links()[3], false);
            expect(scrolled()).toBe(100);

            focus(links()[3], true);
            expect(scrolled()).toBe(200);
        });
    });
});
