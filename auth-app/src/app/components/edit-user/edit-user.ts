import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  templateUrl: './edit-user.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class EditUserComponent implements OnInit {

  userForm!: FormGroup;
  userId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit() {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.userForm = this.fb.group({
      name: [''],
      email: [''],
      mobile: ['']
    });

    this.userService.getUserById(this.userId).subscribe(user => {
      this.userForm.patchValue(user);
    });
  }

  updateUser() {
    this.userService.updateUser(this.userId, this.userForm.value).subscribe(() => {
      this.toastr.success('User updated successfully');
      this.router.navigate(['/manage-users']);
    });
  }
}