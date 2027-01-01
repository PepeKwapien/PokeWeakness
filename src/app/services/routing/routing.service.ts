import { Location } from '@angular/common';
import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class RoutingService {
    private readonly router = inject(Router);
    private readonly location = inject(Location);

    public navigateToPokemonPage(pokemonName: string) {
        this.router.navigate(['/', pokemonName]);
    }

    /** Takes the place of the failed address in the history, so Back doesn't lead to it and fail again. */
    public navigateToNotFound(pokemonName: string) {
        this.router.navigate(['/missingno'], { replaceUrl: true, state: { pokemonName } });
    }

    /** The name given to navigateToNotFound for the open history entry. Null when /missingno was opened directly. */
    public getNotFoundPokemonName(): string | null {
        const state = this.location.getState() as { pokemonName?: unknown } | null;
        return typeof state?.pokemonName === 'string' ? state.pokemonName : null;
    }
}
