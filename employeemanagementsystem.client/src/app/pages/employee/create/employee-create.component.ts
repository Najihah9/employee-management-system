import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConstantService } from '../../../services/constant.service';

@Component({
  selector: 'app-employee-create',
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule
  ],
  templateUrl: './employee-create.component.html'
})
export class EmployeeCreateComponent implements OnInit {
  employeeForm!: FormGroup;

  departments = [];
  positions = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private constantService: ConstantService,
    private router: Router,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit() {
    this.getDepartments();
    this.getPositions();
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      position: ['', Validators.required]
    });
  }

  save() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    this.spinner.show();

    const employee = this.employeeForm.value;

    this.employeeService.list().subscribe((employees: any[]) => {
      const exists = employees.some(emp => emp.email.toLowerCase() === employee.email.toLowerCase());
      if (exists) {
        alert('An employee with this email already exists!');
        this.spinner.hide();
        return;
      }

      this.employeeService.create(employee).subscribe({
        next: () => {
          alert('Employee created successfully!');
          this.spinner.hide();
          this.router.navigate(['/list']);
        },
        error: (err) => {
          this.spinner.hide();
          console.error('Error creating employee', err);
          alert('Failed to create employee');
        }
      });
    });
  }

  getDepartments() {
    this.constantService.departments().subscribe((result: any[]) => {
      this.departments = result;
    });
  }

  getPositions() {
    this.constantService.positions().subscribe((result: any[]) => {
      this.positions = result;
    });
  }
}
