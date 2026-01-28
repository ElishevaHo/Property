import { Routes } from '@angular/router';
import { SingleProperty } from './single-property/single-property';
import { Home } from './home/home';
import {AddProperty} from '../app/add-property/add-property'
export const routes: Routes = [
{ 
    path: '', 
    component: Home 

  },
  { 
    path: 'property-details/:id', 
    component: SingleProperty 

  },
      { 
    path: 'add-property', 
    component: AddProperty 
  },
  {
    path: '**', 
    redirectTo: '' 
 
  },

];
