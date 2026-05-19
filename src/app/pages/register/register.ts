import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { User } from '../../services/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  http = inject(HttpClient);
  private userService = inject(User);
  private router = inject(Router);

  registerObj: any = {
    firstName: '',
    lastName: '',
    email: '',
    track: '',
    teamName: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  };

  onRegister() {
    if (this.registerObj.password !== this.registerObj.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.http.post<any>('https://69cf6509a4647a9fc6755411.mockapi.io/users', this.registerObj)
      .subscribe({
        next: (res) => {
          this.userService.setLoginSession(res);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          alert('Something went wrong!');
          console.error(err);
        }
      });
  }
}
