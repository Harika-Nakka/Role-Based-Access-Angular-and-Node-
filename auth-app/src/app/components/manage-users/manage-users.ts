import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserTable } from '../user-table/user-table';

@Component({
  standalone: true,
  selector: 'app-manage-users',
  templateUrl: './manage-users.html',
  imports: [CommonModule, RouterModule, UserTable]
})
export class ManageUsersComponent implements OnInit {

  users: any[] = [];
  

  constructor(
    private userService: UserService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadUsers();
  }


  
loadUsers() {
  this.userService.getUsers().subscribe({
    next: (res) => {
      console.log('Fetched users:', res);
      this.users = res;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Error loading users:', err);
      this.toastr.error('Failed to load users');
    }
  });
}

  


  changeRole(user: any) {
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';

    this.userService.updateRole(user.id, newRole)
      .subscribe(() => {
        user.role = newRole;
        this.toastr.success('Role updated successfully');
      });
  }

  loggedInUserId = Number(localStorage.getItem('userId'));

deleteUser(user: any) {
  if (user.id === this.loggedInUserId) {
    this.toastr.error('You cannot delete your own account');
    return;
  }

  if (!confirm(`Are you sure you want to delete ${user.name}?`)) {
    return;
  }

  this.userService.deleteUser(user.id).subscribe({
    next: () => {
      this.toastr.success('User deleted successfully');
      this.loadUsers();  // refresh list
    },
    error: () => {
      this.toastr.error('Failed to delete user');
    }
  });
}

trackById(index: number, user: any): number {
  return user.id;
}

}