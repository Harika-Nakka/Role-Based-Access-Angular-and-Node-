import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
//import { NgxSpinnerService } from 'ngx-spinner';
import {Router} from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm: FormGroup;

  constructor(
  private fb: FormBuilder,
  private authService: AuthService,
  private router: Router,
  private toastr: ToastrService
  // private spinner: NgxSpinnerService
) {
  this.registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    password: [
  '',
  [
    Validators.required,
    Validators.pattern(
      '^(?=.*[A-Za-z])(?=.*\\d)(?=.*[!@#$%^&*])[A-Za-z\\d!@#$%^&*]{8,}$'
    )
  ]
]
  });
}
// Password validation rules for display
passwordRules = [
  'Minimum 8 characters',
  'At least one number',
  'At least one special character'
];


// Method to handle registration
onRegister() {
  if (this.registerForm.invalid) return;
  // this.spinner.show();
  this.authService.register(this.registerForm.value).subscribe({
    next: () => {
      
      // this.spinner.hide();
      this.router.navigate(['/login']);
      this.toastr.success('Registration successful! Please login.', 'Success');
      //alert('Registration successful! Please login.');
      //this.registerForm.reset();
    },
    error: (err) => {
      // this.spinner.hide();
      this.toastr.error(
        err.error?.message || 'Registration failed',
        'Error'
      );
    }
  });
  
}


}