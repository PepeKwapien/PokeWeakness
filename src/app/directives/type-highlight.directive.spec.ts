import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { TypeHighlightDirective } from './type-highlight.directive';

@Component({ imports: [TypeHighlightDirective], template: '<p appTypeHighlight>Weakens fire and water moves</p>' })
class HostComponent {}

describe('TypeHighlightDirective', () => {
    it('highlights the names of types and keeps the text', async () => {
        const fixture = TestBed.createComponent(HostComponent);
        await fixture.whenStable();
        const paragraph = fixture.nativeElement.querySelector('p') as HTMLElement;
        expect([...paragraph.querySelectorAll('span')].map((span) => span.textContent)).toEqual(['fire', 'water']);
        expect(paragraph.textContent).toBe('Weakens fire and water moves');
    });
});
