import { Component, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, MinLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, CanDeactivateFn } from '@angular/router'; 
import { Subscription } from 'rxjs';
import { passwordMatch } from '../../custom validators/password-match';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnDestroy{

  canDeactivate(){
    if(this.registerFormObj.dirty && !this.isSubmitted){
      return window.confirm("There are some changes not saved it the form, are you sure you want to leave ?");
    }
    return true;
  }

  isSubmitted: boolean = false;
  registerFormObj: FormGroup= new FormGroup({
    name: new FormControl("",[Validators.required, Validators.minLength(3), Validators.maxLength(20)]),
    email: new FormControl("",[Validators.required, Validators.email]),
    password: new FormControl("",[Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)]),
    rePassword: new FormControl("",[Validators.required , Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)]),
    phone: new FormControl("",[Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]),
  },{validators:passwordMatch});

  responseErrorMessage: string = "";
  isLoading=false;
  signUpSubscription!:Subscription

  constructor(private authService:AuthService , private router:Router){}
handleSignUp(){

  
  if(this.registerFormObj.valid){
    this.isLoading=true;
    this.signUpSubscription=this.authService.signUp(this.registerFormObj.value).subscribe({
      next:(response:any)=>{
        this.isLoading = false;
        this.isSubmitted = true;
        this.router.navigate(["/login"])},
      error: (err) => {
    this.isLoading = false;
    console.log('Full error response:', err); 
    console.log('Error message:', err.error?.message); 
    console.log('Error details:', err.error?.errors); 
    this.responseErrorMessage = err.error?.message || 'Invalid current password';
}
    }) 
  }  
  }

  ngOnDestroy(): void {
    if (this.signUpSubscription) { 
        this.signUpSubscription.unsubscribe();
    }
}

}
