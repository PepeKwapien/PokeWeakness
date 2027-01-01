import { TestBed } from '@angular/core/testing';

import { ProgressBarComponent } from './progress-bar.component';

describe('ProgressBarComponent', () => {
    const show = async (value: number) => {
        const fixture = TestBed.createComponent(ProgressBarComponent);
        fixture.componentRef.setInput('value', value);
        await fixture.whenStable();
        return fixture.nativeElement.querySelector('.bar') as HTMLElement;
    };

    it.each([
        [0, 'weak'],
        [41, 'weak'],
        [42, 'average'],
        [83, 'average'],
        [84, 'strong'],
        [107, 'strong'],
        [108, 'epic']
    ])('shows a stat of %i as %s', async (value, expected) => {
        const bar = await show(value);
        expect(bar.className).toBe(`bar ${expected}`);
        expect(parseFloat(bar.style.width)).toBeCloseTo((value / 120) * 100);
    });

    it.each([120, 255])('fills the whole bar, and no more, for %i', async (value) => {
        const bar = await show(value);
        expect(bar.style.width).toBe('100%');
        expect(bar.className).toBe('bar epic');
    });
});
