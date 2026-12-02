import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Profile } from './pages/profile/profile';
import { AdminModule } from './admin/admin-module';
import { adminAuthGuard } from './admin-auth-guard';
import { authGuard } from './auth-guard';
import { jobSeekerGuard } from './auth/job-seeker-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'ui-kit',
    loadComponent: () => import('./pages/ui-kit/ui-kit').then((m) => m.UiKit),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/common/login/login').then((m) => m.Login),
  },
  {
    path: 'company-login',
    loadComponent: () => import('./pages/common/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/common/register/register').then((m) => m.Register),
  },
  {
    path: 'forget-password',
    loadComponent: () =>
      import('./pages/common/forget-password/forget-password').then((m) => m.ForgetPassword),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./pages/common/reset-password/reset-password').then((m) => m.ResetPassword),
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin-module').then((m) => m.AdminModule),
    canActivateChild: [adminAuthGuard],
  },
  {
    path: 'dashboard',
    canMatch: [jobSeekerGuard],
    loadChildren: () => import('./dashboard/dashboard-module').then((m) => m.DashboardModule),
  },
  {
    path: 'company',
    loadChildren: () => import('./company/company-module').then((m) => m.CompanyModule),
    canActivateChild: [authGuard],
  }
];
