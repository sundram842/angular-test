import { Routes } from '@angular/router';
import { Test1 } from './test-1/test-1';
import { Directives } from './directives/directives';
import { Parent } from './parent/parent';
import { Hooks } from './hooks/hooks';

export const routes: Routes = [
    {
        path:'test', component:Test1
    },
    {
        path:"directives", component:Directives
    },
    {
        path:"communication", component:Parent
    },
    {
        path:"hooks", component:Hooks
    }
];
