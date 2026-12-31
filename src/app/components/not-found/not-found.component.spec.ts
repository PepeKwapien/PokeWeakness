import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SearchService } from 'src/app/services/search/search.service';

import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
    it('shows the name from the search field', async () => {
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        TestBed.inject(SearchService).pokemonFormControl.setValue('agumon');
        const fixture = TestBed.createComponent(NotFoundComponent);
        await fixture.whenStable();
        expect(fixture.nativeElement.querySelector('h2').textContent).toBe('Pokemon agumon not found');
    });
});
