import { Component, computed, input, signal } from '@angular/core';
import { PokeballComponent } from 'src/app/components/pokeball/pokeball.component';
import { measureEmptyBelow } from 'src/app/helpers/empty-below.helper';

/** The sprite of a Pokemon, or the outline of a Pokeball when there is none or it can't be loaded. */
@Component({
    selector: 'app-pokemon-image',
    imports: [PokeballComponent],
    templateUrl: './pokemon-image.component.html',
    styleUrl: './pokemon-image.component.scss',
    host: { '[style.--empty-below]': 'emptyBelow()' }
})
export class PokemonImageComponent {
    public readonly image = input.required<string | null>();
    /** Empty when the name is written next to the image. */
    public readonly alt = input('');
    /**
     * For an image on the mixin `platform`: measures how far the Pokemon is above the edge of its sprite, so that the mixin
     * can put its feet on the shadow. Until then a Pokeball is shown, so it never jumps.
     */
    public readonly standing = input(false);

    private readonly failedImage = signal<string | null>(null);
    private readonly measured = signal<{ image: string | null; emptyBelow: number } | null>(null);

    public readonly shownImage = computed(() => (this.image() === this.failedImage() ? null : this.image()));
    public readonly isReady = computed(() => !this.standing() || this.measured()?.image === this.image());
    public readonly emptyBelow = computed(() => {
        const measured = this.measured();
        return measured && this.shownImage() === measured.image ? `${measured.emptyBelow * 100}%` : null;
    });

    public onLoad(event: Event): void {
        if (this.standing()) {
            this.measured.set({ image: this.image(), emptyBelow: measureEmptyBelow(event.target as HTMLImageElement) });
        }
    }

    public onError(): void {
        this.failedImage.set(this.image());
    }
}
