import { Routes } from '@angular/router';
import { Auth } from './auth/auth/auth';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path:'dashboard',
        component: Dashboard
    },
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
