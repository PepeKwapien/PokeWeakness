import { Location } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { SearchService } from 'src/app/services/search/search.service';
import { gyarados, rotomWash } from 'src/app/testing/pokemon-examples';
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
});
