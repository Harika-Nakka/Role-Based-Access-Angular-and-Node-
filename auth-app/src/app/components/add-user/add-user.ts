import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-add-user',
  templateUrl: './add-user.html',
  imports: [CommonModule,
            ReactiveFormsModule
  ]
})
export class AddUserComponent implements OnInit {

  //this variable will be assigned before it is used
  userForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: [''],
      email: [''],
      mobile: [''],
      password: ['']
    });
  }

  addUser() {
    this.userService.addUser(this.userForm.value).subscribe(() => {
      this.toastr.success('User created successfully');
      this.router.navigate(['/manage-users']);
    });
  }
}