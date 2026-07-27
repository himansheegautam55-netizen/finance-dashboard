import { Routes } from '@angular/router';
import { UsersComponent } from './users/users';

export const routes: Routes = [
    {path: 'users', component: UsersComponent},     
    {path: 'budgets', loadComponent: () => import('./budget/budget').then(m => m.BudgetsComponent)},
    {path: 'bus-booking', loadComponent: () => import('./bus-booking/bus-booking').then(m => m.BusBooking)}
]
