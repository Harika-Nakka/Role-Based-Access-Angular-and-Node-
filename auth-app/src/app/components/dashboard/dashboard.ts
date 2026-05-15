import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  
  
  isAdmin = false;


  constructor(private router: Router, private authService: AuthService) {}

  
ngOnInit() {
    this.isAdmin = this.authService.isAdmin();
  }


  logout() {
    // Remove JWT token
    this.authService.logout();

    // Redirect to login
    this.router.navigate(['/login']);
  }

   userStatus: 'active' | 'pending' | 'blocked' = 'active';
  //userStatus='blocked';
}