import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonImageComponent } from './pokemon-image.component';

describe('PokemonImageComponent', () => {
    let fixture: ComponentFixture<PokemonImageComponent>;
    const image = () => fixture.nativeElement.querySelector('img') as HTMLImageElement | null;
    const pokeball = () => fixture.nativeElement.querySelector('app-pokeball') as HTMLElement | null;

    const show = async (src: string | null) => {
        fixture.componentRef.setInput('image', src);
        await fixture.whenStable();
    };

    beforeEach(() => {
        fixture = TestBed.createComponent(PokemonImageComponent);
        fixture.componentRef.setInput('alt', 'Image of mew');
    });

    it('shows the image', async () => {
        await show('mew.png');
        expect(image()?.getAttribute('src')).toBe('mew.png');
        expect(image()?.alt).toBe('Image of mew');
        expect(pokeball()).toBeNull();
    });

    it('shows a Pokeball without an image', async () => {
        await show(null);
        expect(image()).toBeNull();
        expect(pokeball()?.getAttribute('aria-label')).toBe('No image available');
    });

    it('shows a Pokeball when the image is broken, and the next image normally', async () => {
        await show('broken.png');
        image()?.dispatchEvent(new Event('error'));
        await fixture.whenStable();
        expect(image()).toBeNull();
        expect(pokeball()).not.toBeNull();

        await show('mew.png');
        expect(image()?.getAttribute('src')).toBe('mew.png');
    });

    describe('standing on a platform', () => {
        const emptyBelow = () => (fixture.nativeElement as HTMLElement).style.getPropertyValue('--empty-below');
        const isHidden = () => image()?.classList.contains('waiting');

        const load = async (alphaFromTop: number[]) => {
            vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
                drawImage: vi.fn(),
                getImageData: () => ({
                    data: new Uint8ClampedArray(alphaFromTop.flatMap((alpha) => [0, 0, 0, alpha])),
                    width: 1,
                    height: alphaFromTop.length
                })
            } as unknown as CanvasRenderingContext2D);
            image()?.dispatchEvent(new Event('load'));
            await fixture.whenStable();
        };

        beforeEach(() => fixture.componentRef.setInput('standing', true));
        afterEach(() => vi.restoreAllMocks());

        it('shows a Pokeball until the image is loaded, then says how much of it is empty below', async () => {
            await show('turtwig.png');
            expect(image()?.getAttribute('crossorigin')).toBe('anonymous');
            expect(isHidden()).toBe(true);
            expect(pokeball()).not.toBeNull();
            expect(pokeball()?.hasAttribute('aria-label')).toBe(false);

            await load([0, 255, 255, 0]);
            expect(isHidden()).toBe(false);
            expect(pokeball()).toBeNull();
            expect(emptyBelow()).toBe('25%');
        });

        it('forgets the measure of the image before', async () => {
            await show('turtwig.png');
            await load([255, 0]);
            expect(emptyBelow()).toBe('50%');

            await show('mew.png');
            expect(emptyBelow()).toBe('');
            expect(isHidden()).toBe(true);
            await show(null);
            expect(emptyBelow()).toBe('');
        });

        it('shows a Pokeball when the image is broken', async () => {
            await show('broken.png');
            image()?.dispatchEvent(new Event('error'));
            await fixture.whenStable();
            expect(image()).toBeNull();
            expect(pokeball()?.getAttribute('aria-label')).toBe('No image available');
        });
    });
});
