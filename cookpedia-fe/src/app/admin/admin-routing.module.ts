import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';

const routes: Routes = [
  {
  path:"",component:DashboardComponent,title:"Admin Dashboard"
  },
  {
    path:"download-list",component:DashboardComponent,title:"Admin Dashboard"
  },
  {
    path:"user-list",component:RecipeListComponent,title:"User lid"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
