import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SearchService } from 'src/app/services/search/search.service';
import {
    charizard,
    charizardMegaX,
    gyarados,
    magikarp,
    pokemonWithoutData,
    rotomWash,
    spiritomb
} from 'src/app/testing/pokemon-examples';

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

    it('shows the forms after the attack and before the abilities, with the open one marked', async () => {
        await answer('Rotom%20Wash', rotomWash);
        expect(query('app-pokemon-header')?.nextElementSibling).toBe(query('main'));
        expect([...element().querySelectorAll('h2')].map((heading) => heading.textContent)).toEqual([
            'Attack with',
            'Forms',
            'Check its ability first',
            'Base stats',
            'Avoid'
        ]);
        const forms = query('app-alternate-forms-section');
        expect(forms?.querySelectorAll('a').length).toBe(6);
        expect(forms?.querySelector('[aria-current]')?.textContent?.trim()).toBe('Rotom Wash');
    });

    it('marks the open form by the name in the answer, however the address is written', async () => {
        await harness.navigateByUrl('/rotom%20wash');
        await answer('rotom%20wash', rotomWash);
        expect(query('app-alternate-forms-section [aria-current]')?.textContent?.trim()).toBe('Rotom Wash');
    });

    it('has no section and no heading for the forms when there are none', async () => {
        await answer('Rotom%20Wash', spiritomb);
        expect(query('app-alternate-forms-section')).toBeNull();
        expect(element().textContent).not.toContain('Forms');
        expect(query('.side')?.firstElementChild).toBe(query('app-ability-section'));
    });

    it('shows the evolution after the forms and before the abilities, with the open Pokemon marked', async () => {
        await answer('Rotom%20Wash', charizard);
        expect([...element().querySelectorAll('h2')].map((heading) => heading.textContent)).toEqual([
            'Attack with',
            'Forms',
            'Evolution',
            'Check its ability first',
            'Base stats',
            'Avoid'
        ]);
        expect(query('app-evolution-section [aria-current]')?.textContent?.trim()).toBe('Charizard');
    });

    it('marks no member of the evolution on the page of a mega', async () => {
        await answer('Rotom%20Wash', charizardMegaX);
        expect(query('app-evolution-section')?.querySelectorAll('a').length).toBe(3);
        expect(query('app-evolution-section [aria-current]')).toBeNull();
        expect(query('app-alternate-forms-section [aria-current]')?.textContent?.trim()).toBe('Charizard Mega X');
    });

    it('starts the right column with the evolution when there are no forms', async () => {
        await answer('Rotom%20Wash', magikarp);
        expect(query('.side')?.firstElementChild).toBe(query('app-evolution-section'));
    });

    it('has no section and no heading for the evolution when there is none', async () => {
        await answer('Rotom%20Wash', rotomWash);
        expect(query('app-evolution-section')).toBeNull();
        expect(element().textContent).not.toContain('Evolution');
        expect(query('app-alternate-forms-section')?.nextElementSibling).toBe(query('app-ability-section'));
    });

    it('shows missing data as missing', async () => {
        await answer('Rotom%20Wash', pokemonWithoutData);
        expect(element().textContent).toContain('No type does extra damage');
        expect(element().textContent).toContain('Abilities unknown');
        expect(element().textContent).not.toMatch(/null|undefined|NaN/);
        expect(query('img')).toBeNull();
    });
});
