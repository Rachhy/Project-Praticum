import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from "@angular/router";
import { User } from '../../services/user';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup = new FormGroup({
    email: new FormControl(""),
    password: new FormControl("")
  });

  userService = inject(User);
  router = inject(Router);

  onlogin() {
    const formValue = this.loginForm.value;

    this.userService.onUserLogin(formValue).subscribe({
      next: (users: any[]) => {
        const matchedUser = users.find(u => u.password === formValue.password);

        if (matchedUser) {
          alert("User Found! Logging in...");
          
          // Use the service to save the state and trigger signals
          this.userService.setLoginSession(matchedUser);
          
          // Seamlessly redirect without reloading the full page
          this.router.navigate(['/dashboard']); 
        } else {
          alert("Wrong Password or Email");
        }
      },
      error: () => {
        alert("Something went wrong with the server!");
      }
    });
  }
}