import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { authGuard } from './guards/auth-guard';
import { adminChildGuard } from './guards/admin-child-guard';
import { unsavedChangesGuard } from './guards/unsaved-changes-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
         pathMatch: 'full'

    },
    {
       path:'home',
       loadComponent:()=>import('./home/home').then((component)=>component.Home),
       
        
    },
    {
        path:'form',
        loadComponent:()=>import('./form/form').then((component)=>component.Form),
        canDeactivate: [unsavedChangesGuard]

    },
     {
    path: 'products/:id',
    loadComponent:()=>import('./product-details/product-details').then((c)=>c.ProductDetails)

  },
     {
    path: 'products',
    loadComponent:()=>import('./product/product').then((component)=>component.Product),
     canActivate: [authGuard]
  },
 
  {
    path:'dashboard',
    loadComponent:()=>import('./dashboard/dashboard').then((c)=>c.Dashboard),
    canActivate: [authGuard],
    canActivateChild: [adminChildGuard],
    children:[
        {
            path:'profile',
            loadComponent:()=>import('./profile/profile').then((c)=>c.Profile)
        }
    ]
  },
  {
    path:'**',
    loadComponent:()=>import('./not-found/not-found').then((c)=>c.NotFound)
  }
];
