import { TestBed } from '@angular/core/testing';
import { typeExamples } from 'src/app/testing/pokemon-examples';

import { TypeBadgeComponent } from './type-badge.component';

describe('TypeBadgeComponent', () => {
    const show = async (type: unknown) => {
        const fixture = TestBed.createComponent(TypeBadgeComponent);
        fixture.componentRef.setInput('type', type);
        await fixture.whenStable();
        return fixture.nativeElement.querySelector('.badge') as HTMLElement;
    };

    it('shows name, icon and the color of the API', async () => {
        const badge = await show(typeExamples['Ghost']);
        expect(badge.textContent?.trim()).toBe('Ghost');
        expect(badge.querySelector('path')).not.toBeNull();
        expect(badge.style.getPropertyValue('--type-color')).toBe('#735797');
        expect(badge.style.getPropertyValue('--type-text')).toBe('#FFFFFF');
    });

    it('shows a type without an icon by its name', async () => {
        const badge = await show({ name: 'Stellar', color: '#123456' });
        expect(badge.textContent?.trim()).toBe('Stellar');
        expect(badge.querySelector('svg')).toBeNull();
    });
});
