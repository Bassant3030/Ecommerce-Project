import { UpdateUserPasswordComponent } from './../pages/update-user-password/update-user-password.component';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core'; 
import { BehaviorSubject, Observable } from 'rxjs';
import { RegisterRequest } from '../interfaces/register-request';
import { LoginRequest } from '../interfaces/login-request';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { isPlatformBrowser } from '@angular/common'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private platformId = inject(PLATFORM_ID);

  constructor(private httpClient: HttpClient, private router: Router) {
    if (isPlatformBrowser(this.platformId)) { 
      const token = localStorage.getItem("applicationToken");
      this.isLoggedIn.next(!!token); 
      if (token) {
        this.currentUserNameSubject.next(this.getCurrentUserName(token));
      }
    }
  }

  isLoggedIn = new BehaviorSubject<boolean>(false);
  currentUserNameSubject = new BehaviorSubject<string | null>(null);

  getCurrentUserName(token?: string): string | null {
    if (isPlatformBrowser(this.platformId)) { 
      const currentToken = token || localStorage.getItem("applicationToken");
      if (currentToken) {
        try {
          const decodedToken: any = jwtDecode(currentToken);
          return decodedToken.name;
        } catch (error) {
          console.error("Error decoding token:", error);
          return null;
        }
      }
    }
    return null;
  }

  signUp(regiterObj: RegisterRequest): Observable<any> {
    return this.httpClient.post("https://ecommerce.routemisr.com/api/v1/auth/signup", regiterObj)
  }

  login(loginObj: LoginRequest): Observable<any> {
    return this.httpClient.post("https://ecommerce.routemisr.com/api/v1/auth/signin", loginObj)
  }

  logOut() {
    if (isPlatformBrowser(this.platformId)) { 
      localStorage.removeItem("applicationToken");
    }
    this.isLoggedIn.next(false);
    this.currentUserNameSubject.next(null);
    this.router.navigate(["/login"])
  }
  forgetPassword(form: any): Observable<any> {
    return this.httpClient.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", form);
  }
  verifyResetPasswordCode(form: any): Observable<any> {
    return this.httpClient.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", form)
  }
  resetPassword(form: any): Observable<any> {
    return this.httpClient.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", form)
  }

  updateUserData(userData: any): Observable<any> { 
    return this.httpClient.put("https://ecommerce.routemisr.com/api/v1/users/updateMe", userData);
  }


updateUserPassword(passwordData: any): Observable<any> {
  return this.httpClient.put(
    "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword", 
    passwordData
  );
}
}