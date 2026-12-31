import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { PokemonPageComponent } from './components/pokemon-page/pokemon-page.component';

describe('routes', () => {
    beforeEach(() =>
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)]
        })
    );

    it('opens the page of the Pokemon in the URL and loads it', async () => {
        const harness = await RouterTestingHarness.create();
        await harness.navigateByUrl('/charizard', PokemonPageComponent);
        TestBed.inject(HttpTestingController).expectOne((request) => request.url.endsWith('/pokemon/general/charizard'));
    });

    it('opens the not found page', async () => {
        const harness = await RouterTestingHarness.create();
        await harness.navigateByUrl('/missingno', NotFoundComponent);
    });

    it('redirects an unknown path to the landing page', async () => {
        const harness = await RouterTestingHarness.create();
        await harness.navigateByUrl('/a/b');
        expect(TestBed.inject(Router).url).toBe('/');
    });
});
