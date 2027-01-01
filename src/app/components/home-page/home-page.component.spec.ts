import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SearchService } from 'src/app/services/search/search.service';
import { spiritomb } from 'src/app/testing/pokemon-examples';

import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
    let fixture: ComponentFixture<HomePageComponent>;
    const element = () => fixture.nativeElement as HTMLElement;
    const image = () => element().querySelector<HTMLImageElement>('.platform img');
    const pokeball = () => element().querySelector('.platform app-pokeball');
    const request = () =>
        TestBed.inject(HttpTestingController).expectOne((request) => request.url.endsWith('/pokemon/general/Spiritomb'));

    const expectWorkingLine = () => {
        expect(element().querySelector('.teaser-text')?.textContent).toContain('still not sure what works on Spiritomb?');
        expect(element().querySelector('.teaser-text a')?.getAttribute('href')).toBe('/Spiritomb');
    };

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
        });
        TestBed.inject(SearchService).pokemonFormControl.setValue('rotom');
        fixture = TestBed.createComponent(HomePageComponent);
        await fixture.whenStable();
    });

    it('shows the logo, the tagline and an empty search', () => {
        expect(element().querySelector('h1 img')?.getAttribute('alt')).toBe('PokeWeakness');
        expect(element().textContent).toContain('beat them all!');
        expect(element().querySelector('input')?.value).toBe('');
    });

    it('shows the image of Spiritomb from the API', async () => {
        expect(image()).toBeNull();
        expect(pokeball()).not.toBeNull();
        expectWorkingLine();
        request().flush(spiritomb);
        await fixture.whenStable();
        expect(image()?.getAttribute('src')).toBe(spiritomb.image);
        expectWorkingLine();
    });

    it.each([404, 500, 0])('keeps the line, with a Pokeball for the image, when the request fails with %i', async (status) => {
        request().flush(null, { status, statusText: 'Error' });
        await fixture.whenStable();
        expect(image()).toBeNull();
        expect(pokeball()).not.toBeNull();
        expectWorkingLine();
    });

    it('shows a Pokeball for a broken image', async () => {
        request().flush(spiritomb);
        await fixture.whenStable();
        image()?.dispatchEvent(new Event('error'));
        await fixture.whenStable();
        expect(image()).toBeNull();
        expect(pokeball()).not.toBeNull();
        expectWorkingLine();
    });
});
