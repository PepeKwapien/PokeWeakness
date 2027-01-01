import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RoutingService } from 'src/app/services/routing/routing.service';
import { SearchService } from 'src/app/services/search/search.service';

import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
    const show = async (pokemonName: string | null) => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: RoutingService, useValue: { getNotFoundPokemonName: () => pokemonName } }
            ]
        });
        TestBed.inject(SearchService).pokemonFormControl.setValue('something else');
        const fixture = TestBed.createComponent(NotFoundComponent);
        await fixture.whenStable();
        return fixture.nativeElement.querySelector('h1').textContent;
    };

    it('names the Pokemon that was not found, also in the search field', async () => {
        expect(await show('pikachoo')).toBe('No Pokemon called pikachoo');
        expect(TestBed.inject(SearchService).pokemonFormControl.value).toBe('pikachoo');
    });

    it('shows a message without a name when it is not known', async () => {
        expect(await show(null)).toBe('No such Pokemon');
        expect(TestBed.inject(SearchService).pokemonFormControl.value).toBe('');
    });
});
