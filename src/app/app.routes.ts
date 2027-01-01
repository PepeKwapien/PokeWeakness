import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./components/home-page/home-page.component').then((m) => m.HomePageComponent)
    },
    {
        path: '',
        loadComponent: () => import('./components/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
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
