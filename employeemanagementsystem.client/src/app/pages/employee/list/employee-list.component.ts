import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];

  constructor(private employeeService: EmployeeService, private router: Router) { }

  ngOnInit() {
    this.getEmployees();
  }

  getEmployees() {
    this.employeeService.list().subscribe(data => this.employees = data);
  }

  deleteEmployee(id: number) {

    if (!id || id <= 0) {
      alert('Employee ID is missing');
      return;
    }

    if (!confirm('Are you sure you want to delete this employee?')) return;

    this.employeeService.delete(id).subscribe({
      next: () => {
        this.employees = this.employees.filter((e: any) => e.id !== id);
        alert('Employee deleted successfully');
      },
      error: (err) => {
        console.error('Delete failed', err);
        alert(`Delete failed: ${err.status}`);
      }
    });
  }




  viewEmployee(id: number) {
    this.router.navigate(['/view', id]);
  }

  editEmployee(id: number) {
    this.router.navigate(['/edit', id]);
  }
}
