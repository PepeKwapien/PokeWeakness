import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { SearchService } from 'src/app/services/search/search.service';

import { LandingPageComponent } from './landing-page.component';

@Component({ template: '' })
class EmptyPageComponent {}

describe('LandingPageComponent', () => {
    let fixture: ComponentFixture<LandingPageComponent>;
    const smallLogo = () => fixture.nativeElement.querySelector('.small-logo') as HTMLElement | null;
    const intro = () => fixture.nativeElement.querySelector('.entry-text') as HTMLElement | null;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                provideRouter([
                    { path: '', pathMatch: 'full', component: EmptyPageComponent },
                    { path: ':pokemon', component: EmptyPageComponent }
                ])
            ]
        });
        fixture = TestBed.createComponent(LandingPageComponent);
        await fixture.whenStable();
    });

    it('shows the intro on the root page', () => {
        expect(intro()).not.toBeNull();
        expect(smallLogo()).toBeNull();
    });

    it('shows only the small logo on other pages', async () => {
        await TestBed.inject(Router).navigateByUrl('/charizard');
        await fixture.whenStable();
        expect(smallLogo()).not.toBeNull();
        expect(intro()).toBeNull();
    });

    it('goes back and clears the search when the small logo is clicked', async () => {
        const search = TestBed.inject(SearchService);
        await TestBed.inject(Router).navigateByUrl('/charizard');
        search.pokemonFormControl.setValue('charizard');
        await fixture.whenStable();

        smallLogo()!.click();
        await fixture.whenStable();

        expect(TestBed.inject(Router).url).toBe('/');
        expect(search.pokemonFormControlValue).toBe('');
        expect(intro()).not.toBeNull();
    });
});
