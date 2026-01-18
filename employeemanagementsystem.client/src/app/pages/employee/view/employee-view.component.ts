import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-view',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './employee-view.component.html'
})
export class EmployeeViewComponent implements OnInit {
  employee: any = { name: '', email: '', department: '', position: '' };
  id = null;

  constructor(private route: ActivatedRoute, private employeeService: EmployeeService, private router: Router) { }

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.id = id;
    this.getEmployeeDetails();
    if (!this.employee) this.router.navigate(['/list']);
  }

  getEmployeeDetails() {
    this.employeeService.get(this.id).subscribe((result) => {
      this.employee = result;
    });
  }
}
