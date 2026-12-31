import { TestBed } from '@angular/core/testing';

import { ProgressBarComponent } from './progress-bar.component';

describe('ProgressBarComponent', () => {
    const create = (value: number) => {
        const fixture = TestBed.createComponent(ProgressBarComponent);
        fixture.componentRef.setInput('value', value);
        fixture.componentRef.setInput('max', 100);
        return fixture;
    };

    it.each([
        [34, 'weak'],
        [35, 'average'],
        [69, 'average'],
        [70, 'strong'],
        [89, 'strong'],
        [90, 'epic']
    ])('marks %i%% as %s', async (value, expected) => {
        const fixture = create(value);
        await fixture.whenStable();
        const bar = fixture.nativeElement.querySelector('.bar') as HTMLElement;
        expect(bar.className).toBe(`bar ${expected}`);
        expect(bar.style.width).toBe(`${value}%`);
    });

    it('never fills more than the whole bar, but shows the real value', async () => {
        const fixture = create(255);
        await fixture.whenStable();
        expect(fixture.componentInstance.fillPercentage()).toBe(100);
        expect(fixture.nativeElement.textContent.trim()).toBe('255');
    });
});
