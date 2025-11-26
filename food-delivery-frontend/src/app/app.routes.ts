import { Routes } from '@angular/router';
import { RestaurantListComponent } from './components/restaurant-list/restaurant-list.component';
import { AddRestaurantComponent } from './components/add-restaurant/add-restaurant.component';
import { RestaurantDetailComponent } from './components/restaurant-detail/restaurant-detail.component';
import { EditRestaurantComponent } from './components/edit-restaurant/edit-restaurant.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { AddMenuItemComponent } from './components/add-menu-item/add-menu-item.component';
import { EditMenuItemComponent } from './components/edit-menu-item/edit-menu-item.component';
import { RegisterComponent } from './auth/register.component';
import { ProfileComponent } from './components/profile/profile.component';
//login
import { LoginComponent } from './auth/login.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [


  //logout
  {
    path: 'restaurants',
    loadComponent: () => import('./components/restaurant-list/restaurant-list.component').then(m => m.RestaurantListComponent)
  },




  // { path: 'login', component: LoginComponent },
  // { path: 'register', component: RegisterComponent },
  // { path: 'restaurants', component: RestaurantListComponent },
  // { path: '', redirectTo: '/login', pathMatch: 'full' },
  // { path: '**', redirectTo: '/login' },





  { path: '', redirectTo: '/restaurants', pathMatch: 'full' },
  { path: 'restaurants', component: RestaurantListComponent },
  { path: 'add-restaurant', component: AddRestaurantComponent },
  { path: 'restaurant/:id', component: RestaurantDetailComponent },
  { path: 'edit-restaurant/:id', component: EditRestaurantComponent },
  { path: 'menu/:id', component: MenuListComponent },
  { path: 'add-menu-item/:id', component: AddMenuItemComponent },
  { path: 'edit-menu-item/:itemId', component: EditMenuItemComponent },
  { path: 'profile', component: ProfileComponent }
];