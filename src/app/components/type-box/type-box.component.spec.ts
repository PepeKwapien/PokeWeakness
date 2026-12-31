import { TestBed } from '@angular/core/testing';

import { TypeBoxComponent } from './type-box.component';

describe('TypeBoxComponent', () => {
    const text = async (secondaryType: unknown) => {
        const fixture = TestBed.createComponent(TypeBoxComponent);
        fixture.componentRef.setInput('primaryType', { name: 'fire', color: '#EE8130' });
        fixture.componentRef.setInput('secondaryType', secondaryType);
        await fixture.whenStable();
        return fixture.nativeElement.textContent.trim();
    };

    it('shows both types', async () => {
        expect(await text({ name: 'flying', color: '#A98FF3' })).toBe('fire/flying');
    });

    it('shows one type when the API returns null for the second', async () => {
        expect(await text(null)).toBe('fire');
    });
});
