import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createRelations, gyarados, pokemonWithoutData, rotomWash } from 'src/app/testing/pokemon-examples';

import { AttackSectionComponent } from './attack-section.component';

describe('AttackSectionComponent', () => {
    let fixture: ComponentFixture<AttackSectionComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const tiles = () => [...element().querySelectorAll<HTMLElement>('.tile')];
    const textOf = (tile: HTMLElement, selector: string) => tile.querySelector(selector)?.textContent?.trim();
    const flags = () => tiles().map((tile) => textOf(tile, 'button'));

    const show = async (relations: unknown, abilities: unknown) => {
        fixture = TestBed.createComponent(AttackSectionComponent);
        fixture.componentRef.setInput('relations', relations);
        fixture.componentRef.setInput('abilities', abilities);
        await fixture.whenStable();
    };

    it('shows x4 before x2, with multiplier, icon and name', async () => {
        await show(gyarados.defensiveRelations, gyarados.abilities);
        expect(tiles().map((tile) => [textOf(tile, '.multiplier'), textOf(tile, '.name')])).toEqual([
            ['x4', 'Electric'],
            ['x2', 'Rock']
        ]);
        expect(tiles().every((tile) => tile.querySelector('svg path') !== null)).toBe(true);
        expect(flags()).toEqual([undefined, undefined]);
    });

    it('flags only the type that an ability mentions, and leads to that ability', async () => {
        await show(rotomWash.defensiveRelations, rotomWash.abilities);
        const chosen: string[] = [];
        fixture.componentInstance.abilityChosen.subscribe((name) => chosen.push(name));
        expect(flags()).toEqual([undefined, 'See Levitate first']);

        tiles()[1].querySelector('button')?.click();
        expect(chosen).toEqual(['Levitate']);
    });

    it('names every ability that mentions the type, and leads to the first', async () => {
        await show(createRelations({ double: ['Steel'] }), [
            { name: 'Sturdy', effect: 'No type here.' },
            { name: 'Magnet Pull', effect: 'Opposing Steel-type Pokémon cannot flee.' },
            { name: 'Sand Force', effect: 'Rock-, Ground-, and Steel-type moves are stronger.' }
        ]);
        const chosen: string[] = [];
        fixture.componentInstance.abilityChosen.subscribe((name) => chosen.push(name));
        expect(flags()).toEqual(['See Magnet Pull and Sand Force first']);

        tiles()[0].querySelector('button')?.click();
        expect(chosen).toEqual(['Magnet Pull']);
    });

    it('does not flag a type whose letters are part of another word', async () => {
        await show(createRelations({ double: ['Ice', 'Ground'] }), [
            { name: 'Test', effect: 'Notice the price in the background.' }
        ]);
        expect(flags()).toEqual([undefined, undefined]);
    });

    it('says when no type does extra damage', async () => {
        await show(pokemonWithoutData.defensiveRelations, []);
        expect(tiles()).toEqual([]);
        expect(element().textContent).toContain('No type does extra damage');
    });

    it('shows a type without icon or color by its name, dark on white', async () => {
        await show({ ...createRelations({}), double: [{ name: 'Stellar', color: '' }] }, []);
        expect(textOf(tiles()[0], '.name')).toBe('Stellar');
        expect(tiles()[0].querySelector('svg')).toBeNull();
        expect(tiles()[0].style.backgroundColor).toBe('rgb(255, 255, 255)');
        expect(tiles()[0].style.color).toBe('rgb(20, 33, 61)');
    });
});
