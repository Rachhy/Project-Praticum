import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Constant } from '../Constant/constand';

@Injectable({
  providedIn: 'root',
})
export class User {

  // 1. Create a signal to track the logged-in status
  isLoggedIn = signal<boolean>(false);
  loggedUserData = signal<any>(undefined);
  
  constructor(private http: HttpClient) {
    const loggedData = localStorage.getItem("studentId");
    const loggedUserStr = localStorage.getItem("loggedUser");

    if (loggedData != null && loggedUserStr != null) {
      this.isLoggedIn.set(true);
      this.loggedUserData.set(JSON.parse(loggedUserStr));
    }
  }

  onUserLogin(obj: any) {
    return this.http.get<any[]>(Constant.API_URL + `users?email=${obj.email}`);
  }

  // 2. Helper method to execute the login state change
  setLoginSession(userData: any) {
    localStorage.setItem('loggedUser', JSON.stringify(userData));
    localStorage.setItem('studentId', userData.id); // Assuming studentId comes from user id
    
    // Update the signals!
    this.isLoggedIn.set(true);
    this.loggedUserData.set(userData);
  }

  onUserLogout() {
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("studentId");
    
    // Reset signals!
    this.isLoggedIn.set(false);
    this.loggedUserData.set(undefined);
  }
}