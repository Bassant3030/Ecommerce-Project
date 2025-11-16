import { CartService } from './../../services/cart.service';
import { AuthService } from './../../services/auth.service';
import { Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnDestroy {

  
  loginFormObject: FormGroup = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)])
  })
 
  responseErrorMessage = "";
  isLoading = false;

  loginSubscription!: Subscription;
  isSubmitted= false;

  canDeactivate(){
    if(this.loginFormObject.dirty && !this.isSubmitted){
      return window.confirm("There are some changes not saved it the form, are you sure you want to leave ?");
    }
    return true;
  }


  constructor(private authService: AuthService, private router: Router , private cartService:CartService) {}

  handelLogin() {
    if (this.loginFormObject.valid) {
      this.isLoading = true;
      this.loginSubscription = this.authService
        .login(this.loginFormObject.value)
        .subscribe({
          next: (response) => {
            this.isSubmitted = true;
            console.log(response);
            this.isLoading = false;
            localStorage.setItem("applicationToken", response.token);
            this.authService.isLoggedIn.next(true);

            this.cartService.getUpdatedCartItemsNumber();
            this.authService.currentUserNameSubject.next(response.user.name);
            this.router.navigate(["/home"]);
          },
          error: (err) => {
            console.log(err);
            this.isLoading = false;
            this.responseErrorMessage = err.error.message;
          }
        })
    }
  }

  ngOnDestroy(): void {
    if (this.loginSubscription) {
      this.loginSubscription.unsubscribe();
    }
  }
}