import { Router } from '@angular/router';
import { AuthService } from './../services/auth.service';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { error } from 'console';

@Component({
  selector: 'app-verify-code',
  imports: [ReactiveFormsModule],
  templateUrl: './verify-code.component.html',
  styleUrl: './verify-code.component.css'
})
export class VerifyCodeComponent {
  verifyCodeForm:FormGroup = new FormGroup({
    resetCode: new FormControl("",Validators.required)
  })

  responseErrorMessage="";
  isLoading=false;

  constructor(private  authService:AuthService,private router:Router){}

  handelVerifyCode(){
    if(this.verifyCodeForm.valid){
      this.isLoading=true;
      this.authService.verifyResetPasswordCode(this.verifyCodeForm.value).subscribe({
        next:()=>{
          this.isLoading=false;
          this.router.navigate(["/reset-password"]);        },
        error: (err)=>{
          this.isLoading=false;
          this.responseErrorMessage=err.error.message
        }
      })
    }
  }
}
