import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { User } from './services/user'; // Double-check this path matches your folder structure!

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink], 
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('College-Project-Competition');
  
  // App states
  isDropdownOpen = false;

  // Modern Angular dependency injection
  private router = inject(Router);
  private userService = inject(User); // 1. Inject the user service

  ngOnInit() {
    // We no longer need to manually check storage here! 
    // The User service's constructor handles it automatically on app startup.
  }

  // 2. Getter to dynamically check login status from the service's signal
  get isLoggedIn(): boolean {
    return this.userService.isLoggedIn();
  }

  // 3. Getter to dynamically grab the logged-in user's name
  get userName(): string {
    const data = this.userService.loggedUserData();
    return data ? data.lastName : 'User'; 
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen; 
  }

  onLogout() {
    // 4. Use the service's cleanup method instead of clearing storage manually
    this.userService.onUserLogout(); 
    
    this.isDropdownOpen = false;
    alert("Logged out successfully!");
    this.router.navigate(['/home']); // Redirect back to login screen
  }
}