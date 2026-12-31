import { Service, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class RoutingService {
    private readonly router = inject(Router);

    public readonly isOnRootPage = computed(() => {
        // router.url isn't a signal: reading the last navigation recalculates this after each one
        this.router.lastSuccessfulNavigation();
        return this.router.url === '/';
    });

    public navigateToLandingPage() {
        this.router.navigate(['/']);
    }

    public navigateToPokemonPage(pokemonName: string) {
        this.router.navigate([`/${pokemonName}`]);
    }

    public navigateToNotFound() {
        this.router.navigate(['/missingno']);
    }
}
