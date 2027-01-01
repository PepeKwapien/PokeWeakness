import { HttpClient, HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { DestroyRef, Service, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, EMPTY, Observable, Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { PokemonState } from 'src/app/interfaces/pokemon-state.type';
import { PokemonGeneralInformation } from 'src/app/interfaces/pokemonGeneralInformation.interface';
import { environment } from 'src/environments/environment';
import { RoutingService } from '../routing/routing.service';

@Service()
export class PokemonService {
    private readonly http = inject(HttpClient);
    private readonly routingService = inject(RoutingService);

    private readonly requestedName$ = new Subject<string | null>();
    private readonly _pokemonState$ = new BehaviorSubject<PokemonState | null>(null);

    /** The selected Pokemon, or null when no page of a Pokemon is open. */
    public readonly pokemonState$: Observable<PokemonState | null> = this._pokemonState$;

    constructor() {
        this.requestedName$
            .pipe(
                switchMap((name) => (name === null ? of(null) : this.loadState(name))),
                takeUntilDestroyed(inject(DestroyRef))
            )
            .subscribe((state) => this._pokemonState$.next(state));
    }

    /** Loads the Pokemon, also when it is the one that has just failed. */
    public load(name: string): void {
        this.requestedName$.next(name);
    }

    /** Forgets the selected Pokemon and cancels its request. */
    public clear(): void {
        this.requestedName$.next(null);
    }

    public hasFailed(name: string): boolean {
        const state = this._pokemonState$.value;
        return state?.status === 'failed' && state.name === name;
    }

    public getPokemonGeneralInformation(name: string): Observable<PokemonGeneralInformation> {
        return this.http.get<PokemonGeneralInformation>(
            `${environment.pokemonApiUrl}/pokemon/general/${encodeURIComponent(name)}`
        );
    }

    private loadState(name: string): Observable<PokemonState> {
        return this.getPokemonGeneralInformation(name).pipe(
            map((pokemon): PokemonState => ({ status: 'loaded', name, pokemon })),
            catchError((error: HttpErrorResponse): Observable<PokemonState> => {
                if (error.status === HttpStatusCode.NotFound) {
                    this.routingService.navigateToNotFound(name);
                    return EMPTY;
                }
                return of({ status: 'failed', name });
            }),
            startWith<PokemonState>({ status: 'loading', name })
        );
    }
}
