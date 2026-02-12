import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Home } from './auth/home/home';
import { About } from './auth/about/about';
import { Solutions } from './auth/solutions/solutions';
import { Contact } from './auth/contact/contact';

export const routes: Routes = [
    {
        path: '', redirectTo: '/auth', pathMatch: 'full'
    },
    {
        path: 'auth', component: Auth,
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: Home },
            { path: 'about', component: About },
            { path: 'solutions' , component:Solutions},
            { path: 'contact', component:Contact}
        ]
    }

];
