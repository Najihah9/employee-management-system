import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeListComponent } from './pages/employee/list/employee-list.component';
import { EmployeeViewComponent } from './pages/employee/view/employee-view.component';
import { EmployeeCreateComponent } from './pages/employee/create/employee-create.component';
import { EmployeeEditComponent } from './pages/employee/edit/employee-edit.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: EmployeeListComponent },
  { path: 'view/:id', component: EmployeeViewComponent },
  { path: 'create', component: EmployeeCreateComponent },
  { path: 'edit/:id', component: EmployeeEditComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
