import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmployeeListComponent } from './pages/employee/list/employee-list.component';
import { EmployeeViewComponent } from './pages/employee/view/employee-view.component';
import { EmployeeCreateComponent } from './pages/employee/create/employee-create.component';
import { EmployeeEditComponent } from './pages/employee/edit/employee-edit.component';
import { provideHttpClient } from '@angular/common/http';
import { NgxSpinnerModule } from 'ngx-spinner';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    BrowserAnimationsModule,
    NgxSpinnerModule,
    EmployeeListComponent,
    EmployeeViewComponent,
    EmployeeCreateComponent,
    EmployeeEditComponent
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
