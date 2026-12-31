import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
    beforeEach(() =>
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
        })
    );

    it(`should have as title 'PokeWeakness'`, () => {
        const fixture = TestBed.createComponent(AppComponent);
        expect(fixture.componentInstance.title).toEqual('PokeWeakness');
    });

    it('shows the landing page with the search', async () => {
        const fixture = TestBed.createComponent(AppComponent);
        await fixture.whenStable();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('.entry-text')?.textContent).toContain('beat them all!');
        expect(compiled.querySelector('input')).not.toBeNull();
    });
});
