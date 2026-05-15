import { Component } from '@angular/core';
import { ReactiveFormsModule ,FormBuilder,FormGroup,Validators} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
// import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  
loginForm: FormGroup;
errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    // private spinner: NgxSpinnerService
    private toastr: ToastrService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  

onLogin() {
  if (this.loginForm.invalid) return;
  // this.spinner.show();

  this.authService.login(this.loginForm.value).subscribe({
    next: (res) => {
      //success case
      localStorage.setItem('token', res.token); //save token to local storage
      localStorage.setItem('role', res.role); //save role to local storage
      localStorage.setItem('userId', res.userId); //save userId to local storage

       //toast success message
       this.toastr.success('Login successful!', 'Success');      
      // this.spinner.hide();
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      // this.spinner.hide();
      
this.toastr.error(
        err.error?.message || 'Login failed',
        'Error'
      );
    }
  });
}
  

}
