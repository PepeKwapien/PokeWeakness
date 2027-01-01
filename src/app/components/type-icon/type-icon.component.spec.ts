import { TestBed } from '@angular/core/testing';
import { allTypeExamples } from 'src/app/testing/pokemon-examples';

import { TypeIconComponent } from './type-icon.component';

describe('TypeIconComponent', () => {
    it('has a different icon for each of the 18 types', async () => {
        const icons = new Set<string>();
        for (const type of allTypeExamples) {
            const fixture = TestBed.createComponent(TypeIconComponent);
            fixture.componentRef.setInput('typeName', type.name);
            await fixture.whenStable();
            const paths = [...(fixture.nativeElement as HTMLElement).querySelectorAll('path')];
            icons.add(paths.map((path) => path.getAttribute('d')).join());
        }
        expect(icons.size).toBe(18);
        expect(icons.has('')).toBe(false);
    });
});
