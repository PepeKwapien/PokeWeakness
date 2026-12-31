import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SearchService } from 'src/app/services/search/search.service';

import { PokemonPageComponent } from './pokemon-page.component';

describe('PokemonPageComponent', () => {
    let fixture: ComponentFixture<PokemonPageComponent>;
    const query = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement | null;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                provideRouter([{ path: ':pokemon', children: [] }]),
                { provide: ActivatedRoute, useValue: { params: of({ pokemon: 'mew' }) } }
            ]
        });
        fixture = TestBed.createComponent(PokemonPageComponent);
        await fixture.whenStable();
    });

    it('shows the spinner while loading and puts the name in the search field', () => {
        expect(query('app-spinner')).not.toBeNull();
        expect(query('h2')).toBeNull();
        expect(TestBed.inject(SearchService).pokemonFormControlValue).toBe('mew');
    });

    it('shows the Pokemon once it is loaded', async () => {
        const psychic = { name: 'psychic', color: '#F95587' };
        TestBed.inject(HttpTestingController)
            .expectOne((request) => request.url.endsWith('/pokemon/general/mew'))
            .flush({
                name: 'mew',
                image: null,
                number: null,
                hp: 100,
                attack: 100,
                specialAttack: 100,
                defense: 100,
                specialDefense: 100,
                speed: 100,
                abilities: [],
                defensiveRelations: { no: [], quarter: [], half: [psychic], neutral: [], double: [], quadruple: [] },
                primaryType: psychic,
                secondaryType: null
            });
        await fixture.whenStable();
        expect(query('app-spinner')).toBeNull();
        expect(query('h2')?.textContent).toBe('mew');
        expect(query('app-type-box')?.textContent?.trim()).toBe('psychic');
    });
});
