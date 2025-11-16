import { AuthService } from './../../services/auth.service';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css'
})
export class ForgetPasswordComponent {
forgetPasswordForm:FormGroup=new FormGroup({
  email: new FormControl("",[Validators.required, Validators.email])
});

responseErrorMessage="";
isLoading=false;

constructor(private authService:AuthService, private router: Router){}

handelForgetPassword(){
  if(this.forgetPasswordForm.valid){
    this.isLoading=true;
    this.authService.forgetPassword(this.forgetPasswordForm.value).subscribe({
      next:(response)=>{console.log("response",response)
        this.isLoading=false;
        this.router.navigate(["/verify-code"]);
      },
      error:(err)=>{console.log("error",err)
        this.isLoading=false;
        this.responseErrorMessage=err.error.message
        
      }
    })
  }
}
}
