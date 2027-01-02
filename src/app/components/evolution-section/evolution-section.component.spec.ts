import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EvolutionMember } from 'src/app/interfaces/evolution-member.interface';
import {
    applinFamily,
    charizardFamily,
    eeveeFamily,
    gyaradosFamily,
    raichuFamily,
    silcoonFamily,
    wormadamFamily
} from 'src/app/testing/pokemon-examples';

import { EvolutionSectionComponent } from './evolution-section.component';

describe('EvolutionSectionComponent', () => {
    let fixture: ComponentFixture<EvolutionSectionComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const links = () => [...element().querySelectorAll('a')];
    const nameOf = (link: Element | null | undefined) => link?.textContent?.trim();
    const names = () => links().map(nameOf);
    const current = () => links().filter((link) => link.getAttribute('aria-current') === 'page');
    const tree = () => element().querySelector<HTMLElement>('.tree');

    /** What each arrow leads from and to: the text before it, and the first Pokemon after it. */
    const arrows = () =>
        [...element().querySelectorAll('.arrow')].map(
            (arrow) => `${nameOf(arrow.previousElementSibling)} ${nameOf(arrow.nextElementSibling?.querySelector('a'))}`
        );

    const show = async (family: EvolutionMember, currentName: string) => {
        fixture.componentRef.setInput('family', family);
        fixture.componentRef.setInput('currentName', currentName);
        await fixture.whenStable();
    };

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });
        fixture = TestBed.createComponent(EvolutionSectionComponent);
    });

    it('shows image and name of every member, with an arrow from each to the next', async () => {
        await show(charizardFamily, 'Charmeleon');
        expect(names()).toEqual(['Charmander', 'Charmeleon', 'Charizard']);
        expect(links().map((link) => link.querySelector('img')?.src.split('/').pop())).toEqual(['4.png', '5.png', '6.png']);
        expect(arrows()).toEqual(['Charmander evolves into Charmeleon', 'Charmeleon evolves into Charizard']);
    });

    it('is named by its heading', async () => {
        await show(gyaradosFamily, 'Gyarados');
        const heading = element().querySelector('h2');
        expect(heading?.textContent).toBe('Evolution');
        expect(element().querySelector('nav')?.getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('marks only the member whose page is open', async () => {
        await show(raichuFamily, 'Raichu');
        expect(current().map(nameOf)).toEqual(['Raichu']);

        await show(raichuFamily, 'Raichu Alola');
        expect(current().map(nameOf)).toEqual(['Raichu Alola']);

        await show(raichuFamily, 'Pichu');
        expect(current().map(nameOf)).toEqual(['Pichu']);
    });

    it('marks no member on the page of a mega', async () => {
        await show(charizardFamily, 'Charizard Mega X');
        expect(names()).toEqual(['Charmander', 'Charmeleon', 'Charizard']);
        expect(current()).toEqual([]);
    });

    it('gives every branch of Eevee a row with an arrow, in the order of the API', async () => {
        await show(eeveeFamily, 'Sylveon');
        const into = ['Vaporeon', 'Jolteon', 'Flareon', 'Espeon', 'Umbreon', 'Leafeon', 'Glaceon', 'Sylveon'];
        expect(names()).toEqual(['Eevee', ...into]);
        expect(arrows()).toEqual(into.map((name) => `Eevee evolves into ${name}`));
        expect(element().querySelectorAll('li').length).toBe(8);
        expect(current().map(nameOf)).toEqual(['Sylveon']);
    });

    it('shows what the branches have in common once, wherever the family branches', async () => {
        await show(silcoonFamily, 'Silcoon');
        expect(names()).toEqual(['Wurmple', 'Silcoon', 'Beautifly', 'Cascoon', 'Dustox']);
        expect(arrows()).toEqual([
            'Wurmple evolves into Silcoon',
            'Silcoon evolves into Beautifly',
            'Wurmple evolves into Cascoon',
            'Cascoon evolves into Dustox'
        ]);

        await show(raichuFamily, 'Raichu');
        expect(names()).toEqual(['Pichu', 'Pikachu', 'Raichu', 'Raichu Alola']);
        expect(arrows()).toEqual([
            'Pichu evolves into Pikachu',
            'Pikachu evolves into Raichu',
            'Pikachu evolves into Raichu Alola'
        ]);
    });

    it('shows branches of different lengths, with room for the longest', async () => {
        await show(applinFamily, 'Applin');
        expect(arrows()).toEqual([
            'Applin evolves into Flapple',
            'Applin evolves into Appletun',
            'Applin evolves into Dipplin',
            'Dipplin evolves into Hydrapple'
        ]);
        expect(tree()?.style.getPropertyValue('--stages')).toBe('3');

        await show(gyaradosFamily, 'Gyarados');
        expect(tree()?.style.getPropertyValue('--stages')).toBe('2');
    });

    it('works for more stages than any family has today', async () => {
        await show({ name: 'Egg', image: null, evolvesInto: [raichuFamily] }, 'Raichu');
        expect(names()).toEqual(['Egg', 'Pichu', 'Pikachu', 'Raichu', 'Raichu Alola']);
        expect(tree()?.style.getPropertyValue('--stages')).toBe('4');
    });

    it('is smaller only with more than four rows', async () => {
        const isSmall = () => tree()?.classList.contains('small');
        await show(wormadamFamily, 'Burmy');
        expect(isSmall()).toBe(false);

        const fifth = { name: 'Fifth', image: null, evolvesInto: [] };
        await show({ ...wormadamFamily, evolvesInto: [...wormadamFamily.evolvesInto, fifth] }, 'Burmy');
        expect(isSmall()).toBe(true);

        // Five Pokemon, but only three rows
        await show(applinFamily, 'Applin');
        expect(isSmall()).toBe(false);

        // Rows count wherever the family branches
        await show({ name: 'Two', image: null, evolvesInto: [wormadamFamily, silcoonFamily] }, 'Two');
        expect(isSmall()).toBe(true);
    });

    it('links to the address of each member, special characters included', async () => {
        const evolvesInto = [{ name: 'a/b?c', image: null, evolvesInto: [] }];
        await show({ name: 'Raichu Alola', image: null, evolvesInto }, 'Raichu Alola');
        expect(links().map((link) => link.getAttribute('href'))).toEqual(['/Raichu%20Alola', '/a%2Fb%3Fc']);
    });

    it('shows a Pokeball for a missing and for a broken image, and keeps name and link', async () => {
        await show({ ...gyaradosFamily, image: null }, 'Gyarados');
        links()[1].querySelector('img')?.dispatchEvent(new Event('error'));
        await fixture.whenStable();
        expect(element().querySelector('img')).toBeNull();
        expect(links().every((link) => link.querySelector('app-pokeball') !== null)).toBe(true);
        expect(names()).toEqual(['Magikarp', 'Gyarados']);
        expect(links().map((link) => link.getAttribute('href'))).toEqual(['/Magikarp', '/Gyarados']);
    });
});
