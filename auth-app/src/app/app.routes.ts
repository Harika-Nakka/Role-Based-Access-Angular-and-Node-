import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { AuthGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';


export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'dashboard',component:Dashboard, canActivate: [AuthGuard]},
    {path:'manage-users', loadComponent: () => import('./components/manage-users/manage-users').then(m => m.ManageUsersComponent), canActivate: [adminGuard]},
    {path:'add-user', loadComponent: () => import('./components/add-user/add-user').then(m => m.AddUserComponent), canActivate: [adminGuard]},
    {path:'edit-user/:id', loadComponent: () => import('./components/edit-user/edit-user').then(m => m.EditUserComponent), canActivate: [adminGuard]},
    {path:'profile', loadComponent: () => import('./components/profile/profile').then(m => m.ProfileComponent), canActivate: [AuthGuard]},
    {path:'employees', loadComponent: () => import('./components/employee-list/employee-list').then(m => m.EmployeeListComponent), canActivate: [AuthGuard]}
];
