import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SearchService } from 'src/app/services/search/search.service';
import { gyarados, pokemonWithoutData, rotomWash } from 'src/app/testing/pokemon-examples';

import { PokemonPageComponent } from './pokemon-page.component';

describe('PokemonPageComponent', () => {
    let harness: RouterTestingHarness;
    const element = () => harness.routeNativeElement as HTMLElement;
    const query = (selector: string) => element().querySelector<HTMLElement>(selector);
    const request = (name: string) =>
        TestBed.inject(HttpTestingController).expectOne((request) => request.url.endsWith(`/pokemon/general/${name}`));

    const answer = async (name: string, body: object) => {
        request(name).flush(body);
        await harness.fixture.whenStable();
    };
    const fail = async (name: string) => {
        request(name).flush(null, { status: 500, statusText: 'Error' });
        await harness.fixture.whenStable();
    };

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                provideRouter([{ path: ':pokemon', component: PokemonPageComponent }])
            ]
        });
        harness = await RouterTestingHarness.create('/Rotom%20Wash');
    });

    it('shows the loading screen and puts the name in the search field', () => {
        expect(query('app-loading-screen')?.textContent).toContain('Looking up Rotom Wash');
        expect(TestBed.inject(SearchService).pokemonFormControl.value).toBe('Rotom Wash');
    });

    it('shows what to attack with, with nothing to open, and only x1 closed', async () => {
        await answer('Rotom%20Wash', rotomWash);
        expect(query('app-loading-screen')).toBeNull();
        expect(query('h1')?.textContent).toBe('Rotom Wash');
        const attack = query('app-attack-section');
        expect(attack?.textContent).toMatch(/x2\s*Grass.*x2\s*Ground/);
        expect(attack?.closest('details')).toBeNull();
        expect([...element().querySelectorAll('details')].map((details) => details.closest('app-neutral-section'))).toEqual([
            query('app-neutral-section')
        ]);
        for (const section of ['app-ability-section', 'app-avoid-section', 'app-stats-section']) {
            expect(query(section)).not.toBeNull();
        }
    });

    it('leads from the flag to the ability', async () => {
        await answer('Rotom%20Wash', rotomWash);
        document.body.append(harness.fixture.nativeElement);
        query('.flag')?.click();
        expect(document.activeElement?.querySelector('h3')?.textContent).toBe('Levitate');
        harness.fixture.nativeElement.remove();
    });

    it('shows nothing of the Pokemon before while the next one loads', async () => {
        await answer('Rotom%20Wash', rotomWash);
        await harness.navigateByUrl('/Gyarados');
        expect(element().textContent?.trim()).toBe('Looking up Gyarados…');
        await answer('Gyarados', gyarados);
        expect(query('h1')?.textContent).toBe('Gyarados');
    });

    it('shows the error screen, and tries again as often as asked', async () => {
        await fail('Rotom%20Wash');
        expect(query('app-error-screen')?.textContent).toContain('Couldn’t load Rotom Wash');

        query('button')?.click();
        await harness.fixture.whenStable();
        expect(query('app-loading-screen')).not.toBeNull();
        await fail('Rotom%20Wash');
        expect(query('app-error-screen')).not.toBeNull();

        query('button')?.click();
        await answer('Rotom%20Wash', rotomWash);
        expect(query('h1')?.textContent).toBe('Rotom Wash');
    });

    it('shows missing data as missing', async () => {
        await answer('Rotom%20Wash', pokemonWithoutData);
        expect(element().textContent).toContain('No type does extra damage');
        expect(element().textContent).toContain('Abilities unknown');
        expect(element().textContent).not.toMatch(/null|undefined|NaN/);
        expect(query('img')).toBeNull();
    });
});
