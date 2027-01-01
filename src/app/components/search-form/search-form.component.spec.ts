import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SearchInputComponent } from 'src/app/components/search-input/search-input.component';
import { PokemonService } from 'src/app/services/pokemon/pokemon.service';
import { RoutingService } from 'src/app/services/routing/routing.service';
import { SearchService } from 'src/app/services/search/search.service';

import { SearchFormComponent } from './search-form.component';

describe('SearchFormComponent', () => {
    let fixture: ComponentFixture<SearchFormComponent>;
    let http: HttpTestingController;
    const routing = { navigateToPokemonPage: vi.fn() };
    const searchInput = () =>
        fixture.debugElement.query(By.directive(SearchInputComponent)).componentInstance as SearchInputComponent;

    beforeEach(async () => {
        vi.clearAllMocks();
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), { provide: RoutingService, useValue: routing }]
        });
        http = TestBed.inject(HttpTestingController);
        fixture = TestBed.createComponent(SearchFormComponent);
        await fixture.whenStable();
    });

    it('passes the found suggestions on', async () => {
        TestBed.inject(SearchService).pokemonFormControl.setValue('mew');
        const request = await vi.waitFor(() => http.expectOne((request) => request.url.endsWith('/pokemon/search/mew')));
        request.flush([{ name: 'Mew', image: null, number: null }]);
        await fixture.whenStable();
        expect(searchInput().searchState().options).toEqual([{ name: 'Mew', image: null, number: null }]);
    });

    it('opens the page of the chosen Pokemon', () => {
        searchInput().pokemonName.emit('Mew');
        expect(routing.navigateToPokemonPage).toHaveBeenCalledExactlyOnceWith('Mew');
        expect(TestBed.inject(SearchService).pokemonFormControl.value).toBe('Mew');
        http.expectNone(() => true);
    });

    it('tries again when the chosen Pokemon is the one that failed', () => {
        const isMew = (request: { url: string }) => request.url.endsWith('/pokemon/general/Mew');
        TestBed.inject(PokemonService).load('Mew');
        http.expectOne(isMew).flush(null, { status: 500, statusText: 'Error' });

        searchInput().pokemonName.emit('Mew');
        http.expectOne(isMew);
        expect(routing.navigateToPokemonPage).not.toHaveBeenCalled();
    });
});
