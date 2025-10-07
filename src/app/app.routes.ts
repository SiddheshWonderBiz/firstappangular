import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)},
    {path: 'details/:id', loadComponent: () => import('./pages/details/details.component').then(m => m.DetailsComponent)},
    {path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent)},
    {path: '**', redirectTo: ''} // wildcard route for a 404 page
];
