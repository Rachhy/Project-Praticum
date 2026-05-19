import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../services/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  private userService = inject(User);
  private router = inject(Router);

  get userData(): any {
    return this.userService.loggedUserData();
  }

  get isLoggedIn(): boolean {
    return this.userService.isLoggedIn();
  }

  ngOnInit() {
    if (!this.isLoggedIn) {
      this.router.navigate(['/login']);
    }
  }

  onLogout() {
    this.userService.onUserLogout();
    this.router.navigate(['/login']);
  }
}
