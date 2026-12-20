import { Routes } from '@angular/router';
import { Test1 } from './test-1/test-1';
import { Directives } from './directives/directives';
import { Parent } from './parent/parent';
import { Hooks } from './hooks/hooks';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductDetail } from './product-detail/product-detail';
import { canActivatesGuard } from './guards/can-activates-guard';
import { unsavechangeGuard } from './guards/unsavechange-guard';
import { canMathGuardGuard } from './guards/can-math-guard-guard';

export const routes: Routes = [
    // {
    //     path: '',
    //     component: Home
    // },
    // {
    //     path: 'product-detail',
    //     component: ProductDetail

    // },
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'

    },
    {
      path:'loggedIn',
      loadComponent:()=>import('./event/login/login').then((c)=>c.Login)
    },
     {
      path:'event-list',
      loadComponent:()=>import('./event/event-list/event-list').then((c)=>c.EventList)
    },

    {
      path:'form',
      loadComponent:()=>import('./angular-form/angular-form').then((c)=>c.AngularForm)
    },
       {
        path:'edit-product',
        loadComponent:()=>import('./edit-product/edit-product').then((c)=>c.EditProduct),
        canDeactivate:[unsavechangeGuard]

      },
    {
      path:'login',
      loadComponent:()=>import('./login/login').then((c)=>c.Login)

    },

      {
        path:'home',
        loadComponent:()=>import('./home/home').then((c)=>c.Home),
        canActivate:[canActivatesGuard]
      },
      {
        path:'404',
        loadComponent:()=>import('./page-not-found/page-not-found').then((c)=>c.PageNotFound)
      },
      {
        path:'dashboard',
        loadComponent:()=>import('./dashboard/dashboard').then((c)=>c.Dashboard),
        children:[
            {
                path:'profile',
                loadComponent:()=>import('./profile/profile').then((c)=>c.Profile)
            },
            {
                path:'setting',
                loadComponent:()=>import('./setting/setting').then((c)=>c.Setting)
            }
        ]
      },
       {
        path:'products',
         canMatch:[canMathGuardGuard],
        loadComponent:()=>import('./admin-product/admin-product').then((c)=>c.AdminProduct),
       

      },
      {
        path:'products',
        loadComponent:()=>import('./products/products').then((c)=>c.Products)

      },
      
      {
        path:'product/:id',
        loadComponent:()=>import('./product-detail/product-detail').then((c)=>c.ProductDetail)

      },
   
      {
        path:'**',
        redirectTo:'404'

      },
      
     

    //   /product?category=mobile&page=2&sort=price
];
