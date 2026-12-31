import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PokemonSearchOption } from 'src/app/interfaces/pokemonSearchOption.interface';
import { environment } from 'src/environments/environment';

import { SearchService } from './search.service';

describe('SearchService', () => {
    let service: SearchService;
    let http: HttpTestingController;
    let suggestions: PokemonSearchOption[] | null;
    let processing: boolean;
    const url = (phrase: string) => `${environment.pokemonApiUrl}/pokemon/search/${phrase}`;

    beforeEach(() => {
        vi.useFakeTimers();
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        service = TestBed.inject(SearchService);
        http = TestBed.inject(HttpTestingController);
        service.searchedPokemonSubject.subscribe((value) => (suggestions = value));
        service.searchRequestProcessing.subscribe((value) => (processing = value));
    });

    afterEach(() => {
        http.verify();
        vi.useRealTimers();
    });

    it('searches 300 ms after the last key', () => {
        service.pokemonFormControl.setValue('me');
        vi.advanceTimersByTime(299);
        service.pokemonFormControl.setValue('mew ');
        vi.advanceTimersByTime(299);
        http.expectNone(() => true);
        vi.advanceTimersByTime(1);
        expect(processing).toBe(true);

        http.expectOne(url('mew')).flush([{ name: 'mew', image: null, number: null }]);
        expect(processing).toBe(false);
        expect(suggestions?.map((option) => option.name)).toEqual(['mew']);
    });

    it('requests nothing for an empty phrase', () => {
        service.pokemonFormControl.setValue('  ');
        vi.advanceTimersByTime(300);
        http.expectNone(() => true);
    });

    it('passes an empty result on', () => {
        service.pokemonFormControl.setValue('zzz');
        vi.advanceTimersByTime(300);
        http.expectOne(url('zzz')).flush([]);
        expect(suggestions).toEqual([]);
    });

    it('shows an error as a suggestion, and searches again once restarted', () => {
        service.pokemonFormControl.setValue('mew');
        vi.advanceTimersByTime(300);
        http.expectOne(url('mew')).flush(null, { status: 500, statusText: 'Error' });
        expect(processing).toBe(false);
        expect(suggestions?.map((option) => option.name)).toEqual(['There was an error']);

        service.createSearchPhraseSubscription();
        vi.advanceTimersByTime(300);
        http.expectOne(url('mew')).flush([]);
        expect(suggestions).toEqual([]);
    });

    it('tells existing subscribers about a reset and later results', () => {
        service.pokemonFormControl.setValue('mew');
        vi.advanceTimersByTime(300);
        http.expectOne(url('mew')).flush([]);
        service.resetSuggestions();
        expect(suggestions).toBeNull();

        service.pokemonFormControl.setValue('muk');
        vi.advanceTimersByTime(300);
        http.expectOne(url('muk')).flush([]);
        expect(suggestions).toEqual([]);
    });
});
