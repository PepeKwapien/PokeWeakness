import { HttpClient } from '@angular/common/http';
import { OnDestroy, Service, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { map, debounceTime, distinctUntilChanged, filter, Subscription, switchMap, Observable, BehaviorSubject } from 'rxjs';
import { PokemonSearchOption } from '../../interfaces/pokemonSearchOption.interface';
import { environment } from 'src/environments/environment';
import { shouldSubscriptionBeRereated } from 'src/app/helpers/subscription-creation-validator.helper';

@Service()
export class SearchService implements OnDestroy {
    private readonly http = inject(HttpClient);

    private _searchFormGroup: FormGroup = inject(FormBuilder).group({ pokemon: '' });
    private _searchsubscription$!: Subscription;
    private _searchedPokemonsSubject$: BehaviorSubject<PokemonSearchOption[] | null> = new BehaviorSubject<
        PokemonSearchOption[] | null
    >(null);
    private _searchRequestProcessing$: BehaviorSubject<boolean> = new BehaviorSubject(false);

    constructor() {
        this.createSearchPhraseSubscription();
    }

    public get pokemonFormControl(): FormControl {
        return this._searchFormGroup.get('pokemon')! as FormControl;
    }

    public get pokemonFormControlValue(): string {
        return this._searchFormGroup.get('pokemon')!.value;
    }

    public get searchedPokemonSubject(): Observable<PokemonSearchOption[] | null> {
        return this._searchedPokemonsSubject$;
    }

    public get searchRequestProcessing(): Observable<boolean> {
        return this._searchRequestProcessing$;
    }

    public getSearchSuggestions(pokemonName: string): Observable<PokemonSearchOption[]> {
        return this.http.get<PokemonSearchOption[]>(`${environment.pokemonApiUrl}/pokemon/search/${pokemonName}`);
    }

    public resetSuggestions() {
        this._searchedPokemonsSubject$.next(null);
    }

    ngOnDestroy(): void {
        this._searchsubscription$.unsubscribe();
    }

    public createSearchPhraseSubscription() {
        if (!shouldSubscriptionBeRereated(this._searchsubscription$)) {
            return;
        }

        this._searchsubscription$ = this.pokemonFormControl!.valueChanges.pipe(
            map((phrase) => phrase.trim()),
            debounceTime(300),
            distinctUntilChanged(),
            filter((phrase) => phrase.length !== 0),
            switchMap((phrase) => {
                this._searchRequestProcessing$.next(true);
                return this.getSearchSuggestions(phrase);
            })
        ).subscribe({
            next: (value) => {
                this._searchRequestProcessing$.next(false);
                this._searchedPokemonsSubject$.next(value);
            },
            error: () => {
                this._searchRequestProcessing$.next(false);
                this._searchedPokemonsSubject$.next([
                    { number: 0, image: 'assets/images/missingno.webp', name: 'There was an error' }
                ]);
            }
        });

        // This automatically trigerrs the pipe in case of an recreating when experiencing an error
        // Without it the subscription would fire only after typing second character after an error
        this.pokemonFormControl.patchValue(this.pokemonFormControlValue);
    }
}
