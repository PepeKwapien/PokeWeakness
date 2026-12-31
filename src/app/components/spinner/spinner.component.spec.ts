import { TestBed } from '@angular/core/testing';

import { SpinnerComponent } from './spinner.component';

describe('SpinnerComponent', () => {
    it('shows an image', async () => {
        const fixture = TestBed.createComponent(SpinnerComponent);
        await fixture.whenStable();
        expect(fixture.nativeElement.querySelector('img')).not.toBeNull();
    });
});
