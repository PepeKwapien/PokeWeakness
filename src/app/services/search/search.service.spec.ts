import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SearchState } from 'src/app/interfaces/search-state.interface';
import { environment } from 'src/environments/environment';

import { SearchService } from './search.service';

describe('SearchService', () => {
    let service: SearchService;
    let http: HttpTestingController;
    let state: SearchState;
    const url = (phrase: string) => `${environment.pokemonApiUrl}/pokemon/search/${phrase}`;
    const mew = { name: 'Mew', image: null, number: null };

    const type = (phrase: string) => {
        service.pokemonFormControl.setValue(phrase);
        vi.advanceTimersByTime(300);
    };

    beforeEach(() => {
        vi.useFakeTimers();
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        service = TestBed.inject(SearchService);
        http = TestBed.inject(HttpTestingController);
        service.searchState$.subscribe((value) => (state = value));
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
        expect(state.searching).toBe(true);

        http.expectOne(url('mew')).flush([mew]);
        expect(state).toEqual({ options: [mew], searching: false, failed: false });
    });

    it('encodes the phrase in the address', () => {
        type('a/b?c#d');
        http.expectOne(url('a%2Fb%3Fc%23d'));
    });

    it('does not repeat a search for the same phrase', () => {
        type('mew');
        http.expectOne(url('mew')).flush([mew]);
        type('mew ');
        http.expectNone(() => true);
        expect(state.options).toEqual([mew]);
    });

    it('requests nothing for an empty phrase, and clears the suggestions', () => {
        type('mew');
        http.expectOne(url('mew')).flush([mew]);
        type('  ');
        http.expectNone(() => true);
        expect(state.options).toBeNull();
    });

    it('passes an empty result on', () => {
        type('zzz');
        http.expectOne(url('zzz')).flush([]);
        expect(state).toEqual({ options: [], searching: false, failed: false });
    });

    it('keeps the suggestions until the next ones are here', () => {
        type('mew');
        http.expectOne(url('mew')).flush([mew]);
        type('mewt');
        expect(state).toEqual({ options: [mew], searching: true, failed: false });
        http.expectOne(url('mewt')).flush([]);
        expect(state.options).toEqual([]);
    });

    it.each([404, 500, 0])('says when a search failed with %i, and searches again, also for the same phrase', (status) => {
        type('mew');
        http.expectOne(url('mew')).flush(null, { status, statusText: 'Error' });
        expect(state).toEqual({ options: null, searching: false, failed: true });

        type('mew');
        expect(state.failed).toBe(false);
        http.expectOne(url('mew')).flush([mew]);
        expect(state.options).toEqual([mew]);

        type('muk');
        http.expectOne(url('muk')).flush([]);
        expect(state.options).toEqual([]);
    });

    it('sets a phrase without searching for it, and forgets what was typed before', () => {
        type('mew');
        const request = http.expectOne(url('mew'));
        service.pokemonFormControl.setValue('mewt');
        service.setPhrase('Mewtwo');
        vi.advanceTimersByTime(300);
        http.expectNone(() => true);
        expect(request.cancelled).toBe(true);
        expect(service.pokemonFormControl.value).toBe('Mewtwo');
        expect(state).toEqual({ options: null, searching: false, failed: false });

        type('mew');
        http.expectOne(url('mew')).flush([mew]);
        expect(state.options).toEqual([mew]);
    });
});
