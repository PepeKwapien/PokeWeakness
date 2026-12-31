import { TestBed } from '@angular/core/testing';

import { ExpansionPanelComponent } from './expansion-panel.component';

describe('ExpansionPanelComponent', () => {
    it('shows its title and description, closed at first', async () => {
        const fixture = TestBed.createComponent(ExpansionPanelComponent);
        fixture.componentRef.setInput('title', 'Stats');
        fixture.componentRef.setInput('description', 'Base stats');
        await fixture.whenStable();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('mat-panel-title')?.textContent).toBe('Stats');
        expect(compiled.querySelector('mat-panel-description')?.textContent).toBe('Base stats');
        expect(compiled.querySelector('.mat-expanded')).toBeNull();
    });
});
