import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { RoutingService } from './routing.service';

describe('RoutingService', () => {
    let service: RoutingService;
    let router: Router;
    const urlIs = (url: string) => vi.waitFor(() => expect(router.url).toBe(url));

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([
                    { path: '', pathMatch: 'full', children: [] },
                    { path: ':pokemon', children: [] }
                ])
            ]
        });
        service = TestBed.inject(RoutingService);
        router = TestBed.inject(Router);
        router.initialNavigation();
        await router.navigateByUrl('/start');
    });

    it.each([
        ['Rotom Wash', '/Rotom%20Wash'],
        ['a/b?c#d', '/a%2Fb%3Fc%23d']
    ])('opens the page of "%s"', async (name, url) => {
        service.navigateToPokemonPage(name);
        await urlIs(url);
    });

    it('puts the not found page, with the name, in the place of the failed address', async () => {
        await router.navigateByUrl('/pikachoo');
        service.navigateToNotFound('pikachoo');
        await urlIs('/missingno');
        expect(service.getNotFoundPokemonName()).toBe('pikachoo');

        TestBed.inject(Location).back();
        await urlIs('/start');
        expect(service.getNotFoundPokemonName()).toBeNull();
    });

    it('knows no name when the not found page was opened directly', async () => {
        await router.navigateByUrl('/missingno');
        expect(service.getNotFoundPokemonName()).toBeNull();
    });
});
