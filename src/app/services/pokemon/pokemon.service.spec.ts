import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { RoutingService } from '../routing/routing.service';

import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
    let service: PokemonService;
    let http: HttpTestingController;
    const routing = { navigateToPokemonPage: vi.fn(), navigateToNotFound: vi.fn() };
    const url = (name: string) => `${environment.pokemonApiUrl}/pokemon/general/${name}`;

    beforeEach(() => {
        vi.clearAllMocks();
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), { provide: RoutingService, useValue: routing }]
        });
        service = TestBed.inject(PokemonService);
        http = TestBed.inject(HttpTestingController);
    });

    afterEach(() => http.verify());

    it('opens the page and loads the selected Pokemon', () => {
        service.pokemonNameSubject$.next(' mew ');
        expect(routing.navigateToPokemonPage).toHaveBeenCalledWith('mew');
        expect(service.pokemonGeneralInformationSubject$.value).toBeUndefined();

        http.expectOne(url('mew')).flush({ name: 'mew' });
        expect(service.pokemonGeneralInformationSubject$.value?.name).toBe('mew');
    });

    it('requests nothing for an empty name', () => {
        service.pokemonNameSubject$.next('  ');
        http.expectNone(() => true);
    });

    it.each([404, 500])('opens the not found page on %i, and works again once restarted', (status) => {
        service.pokemonNameSubject$.next('nope');
        http.expectOne(url('nope')).flush(null, { status, statusText: 'Error' });
        expect(routing.navigateToNotFound).toHaveBeenCalledOnce();

        service.pokemonNameSubject$.next('mew');
        service.createPokemonGeneralSubscription();
        http.expectOne(url('mew')).flush({ name: 'mew' });
        expect(service.pokemonGeneralInformationSubject$.value?.name).toBe('mew');
    });
});
