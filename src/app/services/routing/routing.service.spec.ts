import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { RoutingService } from './routing.service';

@Component({ template: '' })
class EmptyPageComponent {}

describe('RoutingService', () => {
    let service: RoutingService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([
                    { path: '', pathMatch: 'full', component: EmptyPageComponent },
                    { path: ':pokemon', component: EmptyPageComponent }
                ])
            ]
        });
        service = TestBed.inject(RoutingService);
    });

    it('knows whether the root page is open after each navigation', async () => {
        const router = TestBed.inject(Router);
        expect(service.isOnRootPage()).toBe(true);
        await router.navigateByUrl('/charizard');
        expect(service.isOnRootPage()).toBe(false);
        await router.navigateByUrl('/');
        expect(service.isOnRootPage()).toBe(true);
    });

    it('navigates to the pages', async () => {
        const router = TestBed.inject(Router);
        service.navigateToPokemonPage('mew');
        await vi.waitFor(() => expect(router.url).toBe('/mew'));
        service.navigateToNotFound();
        await vi.waitFor(() => expect(router.url).toBe('/missingno'));
        service.navigateToLandingPage();
        await vi.waitFor(() => expect(router.url).toBe('/'));
    });
});
