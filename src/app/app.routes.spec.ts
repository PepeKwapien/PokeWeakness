import { Location } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { SearchService } from 'src/app/services/search/search.service';
import { charizard, charizardMegaX, gyarados, magikarp, pikachu, rotomWash } from 'src/app/testing/pokemon-examples';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

// The whole app with its real routes and a simulated API
describe('routes', () => {
    let fixture: ComponentFixture<AppComponent>;
    let http: HttpTestingController;
    let router: Router;
    const text = () => fixture.nativeElement.textContent as string;
    const title = () => fixture.nativeElement.querySelector('h1')?.textContent as string;
    const atHome = () => fixture.nativeElement.querySelector('app-home-page') !== null;
    const inputValue = () => fixture.nativeElement.querySelector('input').value as string;

    const isAt = async (url: string) => {
        await vi.waitFor(() => expect(router.url).toBe(url));
        await fixture.whenStable();
    };
    const open = async (url: string) => {
        await router.navigateByUrl(url);
        await fixture.whenStable();
    };
    const back = () => TestBed.inject(Location).back();
    const forward = () => TestBed.inject(Location).forward();
    const request = (name: string) => http.expectOne((request) => request.url.endsWith(`/pokemon/general/${name}`));
    const answer = async (name: string, body: object) => {
        request(name).flush(body);
        await fixture.whenStable();
    };
    const fail = async (name: string, status: number) => {
        request(name).flush(null, { status, statusText: 'Error' });
        await fixture.whenStable();
    };

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)]
        });
        http = TestBed.inject(HttpTestingController);
        router = TestBed.inject(Router);
        fixture = TestBed.createComponent(AppComponent);
        router.initialNavigation();
        await vi.waitFor(() => expect(atHome()).toBe(true));
    });

    it('opens the Pokemon in the URL and loads it', async () => {
        await open('/charizard');
        request('charizard');
        expect(inputValue()).toBe('charizard');
    });

    it('redirects an unknown path to home', async () => {
        await open('/a/b');
        expect(router.url).toBe('/');
        expect(atHome()).toBe(true);
    });

    it('opens the not found page without a name', async () => {
        await open('/missingno');
        expect(title()).toBe('No such Pokemon');
        expect(text()).not.toMatch(/null|undefined/);
    });

    it('leads home with an empty search from the logo', async () => {
        await open('/Rotom%20Wash');
        await answer('Rotom%20Wash', rotomWash);
        fixture.nativeElement.querySelector('.logo').click();
        await isAt('/');
        expect(atHome()).toBe(true);
        expect(inputValue()).toBe('');
        expect(TestBed.inject(SearchService).pokemonFormControl.value).toBe('');
    });

    it('names a Pokemon that does not exist, and goes back to home from there', async () => {
        await open('/pikachoo');
        await fail('pikachoo', 404);
        await isAt('/missingno');
        expect(title()).toBe('No Pokemon called pikachoo');

        back();
        await isAt('/');
        expect(atHome()).toBe(true);
        http.expectNone((request) => request.url.endsWith('pikachoo'));

        forward();
        await isAt('/missingno');
        expect(title()).toBe('No Pokemon called pikachoo');
    });

    it('keeps the address of a Pokemon that could not be loaded', async () => {
        await open('/Rotom%20Wash');
        await fail('Rotom%20Wash', 500);
        expect(router.url).toBe('/Rotom%20Wash');
        expect(title()).toBe('Couldn’t load Rotom Wash');
    });

    it('shows the right Pokemon with Back and Forward, also after failures in between', async () => {
        await open('/Rotom%20Wash');
        await answer('Rotom%20Wash', rotomWash);
        await open('/pikachoo');
        await fail('pikachoo', 404);
        await isAt('/missingno');
        await open('/Gyarados');
        await fail('Gyarados', 500);

        back();
        await isAt('/missingno');
        back();
        await isAt('/Rotom%20Wash');
        await answer('Rotom%20Wash', rotomWash);
        expect(title()).toBe('Rotom Wash');

        forward();
        await isAt('/missingno');
        forward();
        await isAt('/Gyarados');
        await answer('Gyarados', gyarados);
        expect(title()).toBe('Gyarados');
        expect(inputValue()).toBe('Gyarados');
    });

    it('ignores the 404 of a Pokemon that the player has already left', async () => {
        await open('/pikachoo');
        const late = request('pikachoo');
        await open('/');
        expect(late.cancelled).toBe(true);
        expect(router.url).toBe('/');
    });

    describe('going through an evolution family', () => {
        const query = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement | null;
        const members = (selector = 'a') =>
            [...fixture.nativeElement.querySelectorAll(`app-evolution-section ${selector}`)].map((link: Element) =>
                link.textContent?.trim()
            );
        const choose = (name: string) =>
            [...fixture.nativeElement.querySelectorAll('app-evolution-section a')]
                .find((link: Element) => link.textContent?.trim() === name)
                .click();

        beforeEach(async () => {
            await open('/Gyarados');
            await answer('Gyarados', gyarados);
        });

        it('opens the chosen member at its own address with the same family, and goes back', async () => {
            expect(members()).toEqual(['Magikarp', 'Gyarados']);
            expect(members('[aria-current]')).toEqual(['Gyarados']);

            choose('Magikarp');
            await isAt('/Magikarp');
            expect(title()).toBe('Looking up Magikarp…');
            await answer('Magikarp', magikarp);
            expect(title()).toBe('Magikarp');
            expect(members()).toEqual(['Magikarp', 'Gyarados']);
            expect(members('[aria-current]')).toEqual(['Magikarp']);
            expect(inputValue()).toBe('Magikarp');

            back();
            await isAt('/Gyarados');
            await answer('Gyarados', gyarados);
            expect(title()).toBe('Gyarados');
            expect(members('[aria-current]')).toEqual(['Gyarados']);
        });

        it('opens the Pokemon a mega changes from, which is then the current one', async () => {
            await open('/Charizard%20Mega%20X');
            await answer('Charizard%20Mega%20X', charizardMegaX);
            expect(members('[aria-current]')).toEqual([]);

            choose('Charizard');
            await isAt('/Charizard');
            await answer('Charizard', charizard);
            expect(members('[aria-current]')).toEqual(['Charizard']);
        });

        it('shows the error screen at the address of a member that could not be loaded, and can try again', async () => {
            choose('Magikarp');
            await isAt('/Magikarp');
            await fail('Magikarp', 500);
            expect(router.url).toBe('/Magikarp');
            expect(title()).toBe('Couldn’t load Magikarp');

            query('app-error-screen button')?.click();
            await answer('Magikarp', magikarp);
            expect(members('[aria-current]')).toEqual(['Magikarp']);
        });

        it('opens the not found page for a member that does not exist, and goes back', async () => {
            choose('Magikarp');
            await isAt('/Magikarp');
            await fail('Magikarp', 404);
            await isAt('/missingno');
            expect(title()).toBe('No Pokemon called Magikarp');

            back();
            await isAt('/Gyarados');
            await answer('Gyarados', gyarados);
            expect(members('[aria-current]')).toEqual(['Gyarados']);
        });
    });

    describe('switching between forms', () => {
        const query = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement | null;
        const textsOf = (selector: string) =>
            [...fixture.nativeElement.querySelectorAll(selector)].map((element: Element) => element.textContent?.trim());
        const currentForm = () => textsOf('app-alternate-forms-section [aria-current]');
        const choose = (name: string) =>
            [...fixture.nativeElement.querySelectorAll('app-alternate-forms-section a')]
                .find((link: Element) => link.textContent?.trim() === name)
                .click();

        beforeEach(async () => {
            await open('/Charizard');
            await answer('Charizard', charizard);
        });

        it('shows everything about the chosen form at its own address', async () => {
            expect(currentForm()).toEqual(['Charizard']);
            expect(textsOf('app-attack-section .name')).toEqual(['Rock', 'Water', 'Electric']);

            choose('Charizard Mega X');
            await isAt('/Charizard%20Mega%20X');
            expect(title()).toBe('Looking up Charizard Mega X…');
            await answer('Charizard%20Mega%20X', charizardMegaX);

            expect(title()).toBe('Charizard Mega X');
            expect(currentForm()).toEqual(['Charizard Mega X']);
            expect(textsOf('app-pokemon-header app-type-badge')).toEqual(['Fire', 'Dragon']);
            expect(textsOf('app-attack-section .name')).toEqual(['Ground', 'Rock', 'Dragon']);
            expect(textsOf('app-ability-section h3')).toEqual(['Tough Claws']);
            expect(query('app-avoid-section')?.textContent).toMatch(/Electric.*Bug.*Steel/);
            expect(query('app-stats-section')?.textContent).toContain('111');
            expect(inputValue()).toBe('Charizard Mega X');
        });

        it('goes through the forms one by one with Back and Forward', async () => {
            choose('Charizard Mega X');
            await isAt('/Charizard%20Mega%20X');
            await answer('Charizard%20Mega%20X', charizardMegaX);

            back();
            await isAt('/Charizard');
            await answer('Charizard', charizard);
            expect(currentForm()).toEqual(['Charizard']);

            forward();
            await isAt('/Charizard%20Mega%20X');
            await answer('Charizard%20Mega%20X', charizardMegaX);
            expect(currentForm()).toEqual(['Charizard Mega X']);
        });

        it('shows the error screen at the address of a form that could not be loaded, and can try again', async () => {
            choose('Charizard Gmax');
            await isAt('/Charizard%20Gmax');
            await fail('Charizard%20Gmax', 500);
            expect(router.url).toBe('/Charizard%20Gmax');
            expect(title()).toBe('Couldn’t load Charizard Gmax');

            query('app-error-screen button')?.click();
            await answer('Charizard%20Gmax', { ...charizard, name: 'Charizard Gmax' });
            expect(currentForm()).toEqual(['Charizard Gmax']);
        });

        it('opens the not found page for a form that does not exist, and goes back to the form before', async () => {
            choose('Charizard Gmax');
            await isAt('/Charizard%20Gmax');
            await fail('Charizard%20Gmax', 404);
            await isAt('/missingno');
            expect(title()).toBe('No Pokemon called Charizard Gmax');

            back();
            await isAt('/Charizard');
            await answer('Charizard', charizard);
            expect(currentForm()).toEqual(['Charizard']);
        });

        it('opens a form that only its own page lists, and leaves it out on the page of another form', async () => {
            const [first, gmax, starter] = pikachu.forms;
            const libre = { name: 'Pikachu Libre', image: 'https://sprites.example/10084.png' };
            await open('/Pikachu%20Libre');
            await answer('Pikachu%20Libre', { ...pikachu, ...libre, forms: [first, gmax, libre, starter] });
            expect(currentForm()).toEqual(['Pikachu Libre']);
            expect(textsOf('app-alternate-forms-section a')).toEqual([
                'Pikachu',
                'Pikachu Gmax',
                'Pikachu Libre',
                'Pikachu Starter'
            ]);

            choose('Pikachu');
            await isAt('/Pikachu');
            await answer('Pikachu', pikachu);
            expect(currentForm()).toEqual(['Pikachu']);
            expect(textsOf('app-alternate-forms-section a')).toEqual(['Pikachu', 'Pikachu Gmax', 'Pikachu Starter']);
        });
    });
});
