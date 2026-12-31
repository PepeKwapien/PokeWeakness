import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchInputComponent } from './search-input.component';

describe('SearchInputComponent', () => {
    let fixture: ComponentFixture<SearchInputComponent>;
    const options = () => [...document.querySelectorAll<HTMLElement>('mat-option')];

    const open = async (searchOptions: unknown) => {
        fixture.componentRef.setInput('searchOptions', searchOptions);
        await fixture.whenStable();
        fixture.nativeElement.querySelector('input').dispatchEvent(new Event('focusin'));
        await fixture.whenStable();
    };

    beforeEach(() => {
        fixture = TestBed.createComponent(SearchInputComponent);
    });

    it('lists the suggestions and emits the clicked one', async () => {
        const chosen: string[] = [];
        fixture.componentInstance.pokemonName.subscribe((name) => chosen.push(name));
        await open([
            { name: 'mew', image: 'mew.png', number: 151 },
            { name: 'mewtwo', image: 'mewtwo.png', number: 150 }
        ]);
        expect(options().map((option) => option.textContent?.replace(/\s+/g, ''))).toEqual(['#151mew', '#150mewtwo']);

        options()[1].click();
        expect(chosen).toEqual(['mewtwo']);
    });

    it('says when nothing was found, and clears it on click', async () => {
        await open([]);
        expect(options().map((option) => option.textContent?.trim())).toEqual(['No Pokemon with similar name']);

        options()[0].click();
        expect(fixture.componentInstance.searchOptions()).toBeNull();
    });

    it('shows no options before a search', async () => {
        await open(null);
        expect(options()).toEqual([]);
    });

    it('shows the spinner only while loading', async () => {
        await fixture.whenStable();
        expect(fixture.nativeElement.querySelector('app-spinner')).toBeNull();
        fixture.componentRef.setInput('formLoading', true);
        await fixture.whenStable();
        expect(fixture.nativeElement.querySelector('app-spinner')).not.toBeNull();
    });
});
