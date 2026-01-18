import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConstantService } from '../../../services/constant.service';

@Component({
  selector: 'app-employee-edit',
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule
  ],
  templateUrl: './employee-edit.component.html'
})
export class EmployeeEditComponent implements OnInit {
  employeeForm!: FormGroup;
  id = 0;

  departments = [];
  positions = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private constantService: ConstantService,
    private router: Router,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.getDepartments();
    this.getPositions();

    this.id = +this.route.snapshot.params['id'];
    
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      position: ['', Validators.required]
    });
    this.spinner.show();

    this.employeeService.get(this.id).subscribe({
      next: (employee) => {
        this.employeeForm.patchValue(employee);
        this.spinner.hide();
      },
      error: (err) => {
        console.error('Failed to load employee', err);
        alert('Employee not found');
        this.router.navigate(['/list']);
      }
    });
  }

  update(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const updatedEmployee = { ...this.employeeForm.value, id: this.id };
    this.spinner.show();

    this.employeeService.update(this.id, updatedEmployee).subscribe({
      next: () => {
        alert('Employee updated successfully!');
        this.spinner.hide();
        this.router.navigate(['/list']);
      },
      error: (err) => {
        console.error('Update failed', err);
        alert('Failed to update employee');
      }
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
