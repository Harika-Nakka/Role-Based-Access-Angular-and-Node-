import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  standalone: true,
  selector: 'app-profile',
  templateUrl: './profile.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class ProfileComponent implements OnInit {

  profileForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.profileForm = this.fb.group({
      name: [''],
      email: [''],
      mobile: ['']
    });

    this.loadProfile();
  }

  loadProfile() {
    this.userService.getMyProfile().subscribe({
      next: (res) => {
        this.profileForm.patchValue({
          name: res.name,
          email: res.email,
          mobile: res.mobile
        });
      },
      error: () => {
        this.toastr.error('Failed to load profile');
      }
    });
  }

  updateProfile() {
    if (this.profileForm.invalid) return;

    this.userService.updateMyProfile(this.profileForm.value)
      .subscribe({
        next: () => {
          this.toastr.success('Profile updated successfully');
        },
        error: () => {
          this.toastr.error('Failed to update profile');
        }
      });
  }
}
