import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { RouterModule } from '@angular/router';
import { UserTable } from '../user-table/user-table';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  imports: [CommonModule, RouterModule, UserTable]
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (res) => {
        // show only USERS (not ADMIN)
        this.employees = res.filter(u => u.role === 'USER');
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading employees:', err);
      }
    });
  }
}
