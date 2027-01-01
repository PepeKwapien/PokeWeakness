import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { SearchState } from 'src/app/interfaces/search-state.interface';

import { SearchInputComponent } from './search-input.component';

describe('SearchInputComponent', () => {
    let fixture: ComponentFixture<SearchInputComponent>;
    let chosen: string[];
    const input = () => fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const options = () => [...document.querySelectorAll<HTMLElement>('mat-option')];
    const texts = () => options().map((option) => option.textContent?.trim().replace(/\s+/g, ' '));

    const show = async (state: Partial<SearchState>) => {
        fixture.componentRef.setInput('searchState', { options: null, searching: false, failed: false, ...state });
        await fixture.whenStable();
        input().dispatchEvent(new Event('focusin'));
        await fixture.whenStable();
    };

    const press = async (key: string, keyCode: number) => {
        input().dispatchEvent(new KeyboardEvent('keydown', { key, keyCode, bubbles: true }));
        await fixture.whenStable();
    };

    const mews = [
        { name: 'mew', image: 'mew.png', number: 151 },
        { name: 'mewtwo', image: 'mewtwo.png', number: 150 }
    ];

    beforeEach(() => {
        fixture = TestBed.createComponent(SearchInputComponent);
        fixture.componentRef.setInput('inputControl', new FormControl('', { nonNullable: true }));
        chosen = [];
        fixture.componentInstance.pokemonName.subscribe((name) => chosen.push(name));
    });

    it('lists image, name and number, and emits the clicked suggestion', async () => {
        await show({ options: mews });
        expect(texts()).toEqual(['mew#151', 'mewtwo#150']);
        expect(options()[0].querySelector('img')?.getAttribute('src')).toBe('mew.png');

        options()[1].click();
        expect(chosen).toEqual(['mewtwo']);
    });

    it('emits the suggestion chosen with the arrow keys and Enter', async () => {
        await show({ options: mews });
        await press('ArrowDown', 40);
        await press('ArrowDown', 40);
        await press('Enter', 13);
        expect(chosen).toEqual(['mewtwo']);
        expect(input().value).toBe('mewtwo');
    });

    it('shows a suggestion without image and number with neither "#null" nor a broken image', async () => {
        await show({ options: [{ name: 'mew', image: null, number: null }] });
        expect(texts()).toEqual(['mew']);
        expect(options()[0].querySelector('img')).toBeNull();
        expect(options()[0].querySelector('app-pokeball')).not.toBeNull();
    });

    it.each([
        [{ options: [] }, 'No Pokemon with similar name'],
        [{ failed: true }, 'There was an error. Type again to retry.']
    ])('shows a message for %j that opens nothing', async (state, message) => {
        await show(state);
        expect(texts()).toEqual([message]);

        options()[0].click();
        await press('ArrowDown', 40);
        await press('Enter', 13);
        expect(chosen).toEqual([]);
        expect(input().value).toBe('');
    });

    it('shows no options before a search', async () => {
        await show({});
        expect(options()).toEqual([]);
    });

    it('shows the Pokeball only while searching', async () => {
        await show({});
        expect(fixture.nativeElement.querySelector('.searching')).toBeNull();
        await show({ searching: true });
        expect(fixture.nativeElement.querySelector('.searching')).not.toBeNull();
    });
});
