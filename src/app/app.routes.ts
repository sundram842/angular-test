import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';
import { Login } from './pages/login/login';
import { StudentList } from './pages/student-list/student-list';
import { StudentDetail } from './pages/student-detail/student-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Login' },
  {
    path: 'students',
    canActivate: [authGuard], // protects the parent route and all its children
    children: [
      { path: '', component: StudentList, title: 'Students' },
      {
        path: 'new',
        // Lazy loaded: the form code is downloaded only when this route is opened.
        loadComponent: () => import('./pages/student-form/student-form').then((m) => m.StudentForm),
        canDeactivate: [unsavedChangesGuard],
        title: 'Add Student',
      },
      { path: ':id', component: StudentDetail, title: 'Student Details' },
      {
        path: ':id/edit',
        loadComponent: () => import('./pages/student-form/student-form').then((m) => m.StudentForm),
        canDeactivate: [unsavedChangesGuard],
        title: 'Edit Student',
      },
    ],
  },
  { path: '**', component: NotFound, title: 'Not Found' }, // wildcard must be last
];
