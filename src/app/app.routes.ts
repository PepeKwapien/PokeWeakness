import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        children: [
            {
                path: 'missingno',
                loadComponent: () => import('./components/not-found/not-found.component').then((m) => m.NotFoundComponent)
            },
            {
                path: ':pokemon',
                loadComponent: () =>
                    import('./components/pokemon-page/pokemon-page.component').then((m) => m.PokemonPageComponent)
            }
        ]
    },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
