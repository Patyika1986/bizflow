import { Routes } from '@angular/router';
import { Auth } from './auth/auth/auth';

export const routes: Routes = [
    {
        path: '',
        component: Auth
    },
    {
        path: '**',
        redirectTo: 'auth',
        pathMatch: 'full'
    }
];
