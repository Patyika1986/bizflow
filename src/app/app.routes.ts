import { Routes } from '@angular/router';
import { Auth } from './auth/auth/auth';
import { Dashboard } from './pages/dashboard/dashboard';
import { Kunden } from './pages/kunden/kunden';
import { NeuKundeAnlegen } from './components/neu-kunde-anlegen/neu-kunde-anlegen';

export const routes: Routes = [
    {
        path: 'kunden/neu-anlegen',
        component: NeuKundeAnlegen
    },
    {
        path: 'dashboard/kunden',
        component: Kunden
    },
    {
        path: 'dashboard',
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
