import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SearchFormComponent } from 'src/app/components/search-form/search-form.component';

/** Every screen but home: a bar with the logo and the search, and the page below it. */
@Component({
    selector: 'app-main-layout',
    imports: [RouterLink, RouterOutlet, SearchFormComponent],
    templateUrl: './main-layout.component.html',
    styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {}
