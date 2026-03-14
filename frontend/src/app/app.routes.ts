import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { ShellComponent } from './shared/shell/shell.component';

export const routes: Routes = [
  // ── Public ──────────────────────────────────────────────────────────────
  {
    path: '',
    loadComponent: () => import('./public/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./public/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'departments',
    loadComponent: () => import('./public/departments/departments.component').then(m => m.DepartmentsComponent)
  },
  {
    path: 'doctors',
    loadComponent: () => import('./public/doctors/doctors.component').then(m => m.DoctorsComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./public/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./public/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent)
  },

  // ── Patient ──────────────────────────────────────────────────────────────
  {
    path: 'patient',
    component: ShellComponent,          // <-- shell provides the nested router-outlet
    canActivate: [AuthGuard],
    data: { roles: ['patient'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./patient/dashboard/dashboard.component').then(m => m.PatientDashboardComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./patient/appointments/appointments.component').then(m => m.PatientAppointmentsComponent)
      },
      {
        path: 'book-appointment',
        loadComponent: () => import('./patient/book-appointment/book-appointment.component').then(m => m.BookAppointmentComponent)
      },
      {
        path: 'prescriptions',
        loadComponent: () => import('./patient/prescriptions/prescriptions.component').then(m => m.PatientPrescriptionsComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./patient/reports/reports.component').then(m => m.PatientReportsComponent)
      },
    ]
  },

  // ── Doctor ───────────────────────────────────────────────────────────────
  {
    path: 'doctor',
    component: ShellComponent,
    canActivate: [AuthGuard],
    data: { roles: ['doctor'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./doctor/dashboard/dashboard.component').then(m => m.DoctorDashboardComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./doctor/appointments/appointments.component').then(m => m.DoctorAppointmentsComponent)
      },
      {
        path: 'prescriptions',
        loadComponent: () => import('./doctor/prescriptions/prescriptions.component').then(m => m.DoctorPrescriptionsComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./doctor/reports/reports.component').then(m => m.DoctorReportsComponent)
      },
    ]
  },

  // ── Admin ────────────────────────────────────────────────────────────────
  {
    path: 'admin',
    component: ShellComponent,
    canActivate: [AuthGuard],
    data: { roles: ['admin'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./admin/dashboard/dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'doctors',
        loadComponent: () => import('./admin/doctors/doctors.component').then(m => m.AdminDoctorsComponent)
      },
      {
        path: 'patients',
        loadComponent: () => import('./admin/patients/patients.component').then(m => m.AdminPatientsComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./admin/appointments/appointments.component').then(m => m.AdminAppointmentsComponent)
      },
      {
        path: 'departments',
        loadComponent: () => import('./admin/departments/departments.component').then(m => m.AdminDepartmentsComponent)
      },
      {
        path: 'services',
        loadComponent: () => import('./admin/services/services.component').then(m => m.AdminServicesComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./admin/reports/reports.component').then(m => m.AdminReportsComponent)
      },
    ]
  },

  { path: '**', redirectTo: '' }
];
