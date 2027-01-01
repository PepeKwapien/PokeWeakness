import { HttpClient } from '@angular/common/http';
import { DestroyRef, Service, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import {
    BehaviorSubject,
    Observable,
    Subject,
    catchError,
    debounceTime,
    distinctUntilChanged,
    map,
    of,
    startWith,
    switchMap
} from 'rxjs';
import { SearchState } from 'src/app/interfaces/search-state.interface';
import { environment } from 'src/environments/environment';
import { PokemonSearchOption } from '../../interfaces/pokemonSearchOption.interface';

const SEARCH_DELAY_MS = 300;
const NO_SEARCH: SearchState = { options: null, searching: false, failed: false };

@Service()
export class SearchService {
    private readonly http = inject(HttpClient);

    private readonly reset$ = new Subject<void>();
    private readonly _searchState$ = new BehaviorSubject<SearchState>(NO_SEARCH);

    public readonly pokemonFormControl = new FormControl('', { nonNullable: true });
    public readonly searchState$: Observable<SearchState> = this._searchState$;

    constructor() {
        this.reset$
            .pipe(
                startWith(undefined),
                // Starting over cancels the delay and the request of what was typed before
                switchMap(() => this.searchTypedPhrases()),
                takeUntilDestroyed(inject(DestroyRef))
            )
            .subscribe((state) => this._searchState$.next(state));
    }

    /** Puts a text in the field without searching for it, and forgets the suggestions. */
    public setPhrase(phrase: string): void {
        this.pokemonFormControl.setValue(phrase, { emitEvent: false });
        this.reset$.next();
    }

    public getSearchSuggestions(pokemonName: string): Observable<PokemonSearchOption[]> {
        return this.http.get<PokemonSearchOption[]>(
            `${environment.pokemonApiUrl}/pokemon/search/${encodeURIComponent(pokemonName)}`
        );
    }

    private searchTypedPhrases(): Observable<SearchState> {
        return this.pokemonFormControl.valueChanges.pipe(
            map((phrase) => phrase.trim()),
            debounceTime(SEARCH_DELAY_MS),
            // After an error the same phrase is worth another try
            distinctUntilChanged((previous, current) => previous === current && !this._searchState$.value.failed),
            switchMap((phrase) => (phrase === '' ? of(NO_SEARCH) : this.search(phrase))),
            startWith(NO_SEARCH)
        );
    }

    private search(phrase: string): Observable<SearchState> {
        return this.getSearchSuggestions(phrase).pipe(
            map((options): SearchState => ({ options, searching: false, failed: false })),
            catchError(() => of<SearchState>({ options: null, searching: false, failed: true })),
            // The suggestions before stay until the new ones are here
            startWith<SearchState>({ options: this._searchState$.value.options, searching: true, failed: false })
        );
    }
}
