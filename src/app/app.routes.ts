import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Categories } from './pages/categories/categories';
import { Menu } from './pages/menu/menu';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'categories', component: Categories },
    { path: 'menu', component: Menu },
    { path: 'contact', component: Contact },
    { path: '**', component: NotFound }
];
