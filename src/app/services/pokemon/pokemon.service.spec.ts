import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PokemonState } from 'src/app/interfaces/pokemon-state.type';
import { rotomWash, spiritomb } from 'src/app/testing/pokemon-examples';
import { environment } from 'src/environments/environment';
import { RoutingService } from '../routing/routing.service';

import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
    let service: PokemonService;
    let http: HttpTestingController;
    let state: PokemonState | null;
    const routing = { navigateToNotFound: vi.fn() };
    const url = (name: string) => `${environment.pokemonApiUrl}/pokemon/general/${name}`;

    beforeEach(() => {
        vi.clearAllMocks();
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), { provide: RoutingService, useValue: routing }]
        });
        service = TestBed.inject(PokemonService);
        http = TestBed.inject(HttpTestingController);
        service.pokemonState$.subscribe((value) => (state = value));
    });

    afterEach(() => http.verify());

    it('is loading until the Pokemon is there', () => {
        expect(state).toBeNull();
        service.load('Rotom Wash');
        expect(state).toEqual({ status: 'loading', name: 'Rotom Wash' });
        http.expectOne(url('Rotom%20Wash')).flush(rotomWash);
        expect(state).toEqual({ status: 'loaded', name: 'Rotom Wash', pokemon: rotomWash });
    });

    it('encodes the name in the address', () => {
        service.load('a/b?c#d');
        http.expectOne(url('a%2Fb%3Fc%23d'));
    });

    it('shows nothing of the Pokemon before while the next one loads', () => {
        service.load('Rotom Wash');
        http.expectOne(url('Rotom%20Wash')).flush(rotomWash);
        service.load('Spiritomb');
        expect(state).toEqual({ status: 'loading', name: 'Spiritomb' });
        http.expectOne(url('Spiritomb'));
    });

    it('ignores the answer for a Pokemon that is not selected any more', () => {
        service.load('Rotom Wash');
        const oldRequest = http.expectOne(url('Rotom%20Wash'));
        service.load('Spiritomb');
        expect(oldRequest.cancelled).toBe(true);
        http.expectOne(url('Spiritomb')).flush(spiritomb);
        expect(state).toMatchObject({ status: 'loaded', name: 'Spiritomb' });
    });

    it('leads to the not found page on a 404, and then loads the next Pokemon normally', () => {
        service.load('pikachoo');
        http.expectOne(url('pikachoo')).flush(null, { status: 404, statusText: 'Not Found' });
        expect(routing.navigateToNotFound).toHaveBeenCalledExactlyOnceWith('pikachoo');

        service.load('Spiritomb');
        http.expectOne(url('Spiritomb')).flush(spiritomb);
        expect(state).toMatchObject({ status: 'loaded', name: 'Spiritomb' });
    });

    it.each([500, 0])('has failed on status %i, and can load the same Pokemon again', (status) => {
        service.load('Rotom Wash');
        http.expectOne(url('Rotom%20Wash')).flush(null, { status, statusText: 'Error' });
        expect(state).toEqual({ status: 'failed', name: 'Rotom Wash' });
        expect(service.hasFailed('Rotom Wash')).toBe(true);
        expect(service.hasFailed('Spiritomb')).toBe(false);
        expect(routing.navigateToNotFound).not.toHaveBeenCalled();

        service.load('Rotom Wash');
        expect(service.hasFailed('Rotom Wash')).toBe(false);
        http.expectOne(url('Rotom%20Wash')).flush(rotomWash);
        expect(state).toMatchObject({ status: 'loaded' });
    });

    it('forgets the Pokemon and cancels its request when cleared', () => {
        service.load('pikachoo');
        const request = http.expectOne(url('pikachoo'));
        service.clear();
        expect(request.cancelled).toBe(true);
        expect(state).toBeNull();
    });
});
