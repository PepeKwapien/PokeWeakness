import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SearchInputComponent } from 'src/app/components/search-input/search-input.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { SearchService } from 'src/app/services/search/search.service';
import { By } from '@angular/platform-browser';

import { SearchFormComponent } from './search-form.component';

describe('SearchFormComponent', () => {
    let fixture: ComponentFixture<SearchFormComponent>;
    const searchInput = () =>
        fixture.debugElement.query(By.directive(SearchInputComponent)).componentInstance as SearchInputComponent;

    const search = async (phrase: string) => {
        TestBed.inject(SearchService).pokemonFormControl.setValue(phrase);
        await vi.advanceTimersByTimeAsync(300);
        TestBed.inject(HttpTestingController)
            .expectOne((request) => request.url.endsWith(`/pokemon/search/${phrase}`))
            .flush([{ name: phrase, image: null, number: null }]);
        await vi.advanceTimersByTimeAsync(50);
    };

    beforeEach(async () => {
        vi.useFakeTimers();
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([{ path: ':pokemon', children: [] }])]
        });
        fixture = TestBed.createComponent(SearchFormComponent);
        fixture.autoDetectChanges();
        await vi.advanceTimersByTimeAsync(50);
    });

    afterEach(() => vi.useRealTimers());

    it('passes the found suggestions on', async () => {
        await search('mew');
        expect(
            searchInput()
                .searchOptions()
                ?.map((option) => option.name)
        ).toEqual(['mew']);
        expect(searchInput().formLoading()).toBe(false);
    });

    it('still shows suggestions after they were reset', async () => {
        await search('mew');
        TestBed.inject(SearchService).resetSuggestions();
        await vi.advanceTimersByTimeAsync(50);
        expect(searchInput().searchOptions()).toBeNull();

        await search('charizard');
        expect(
            searchInput()
                .searchOptions()
                ?.map((option) => option.name)
        ).toEqual(['charizard']);
    });

    it('selects the chosen Pokemon', () => {
        searchInput().pokemonName.emit('mew');
        expect(TestBed.inject(PokemonService).pokemonNameSubject$.value).toBe('mew');
    });
});
