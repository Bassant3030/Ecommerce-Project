import { AuthService } from './../services/auth.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { FormControl, Validators,ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent {

  resetPasswordForm: FormGroup = new FormGroup({
    email: new FormControl("",[Validators.required, Validators.email]),
    newPassword: new FormControl("",[Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)])
})

responseErrorMessage="";
isLoading=false;

constructor(private authService:AuthService, private router:Router){}

handelResetPassword(){ 
  if(this.resetPasswordForm.valid){
    this.isLoading=true;
    this.authService.resetPassword(this.resetPasswordForm.value).subscribe({
      next:(response)=>{
        this.isLoading=false;
        this.router.navigate(['/login']);
      },
      error:(err)=>{
        this.isLoading=false;
        this.responseErrorMessage=err.error.message;
      }
    
  }
  )
  }   
}

}