import { Component, OnInit } from '@angular/core'; 
import { FormGroup , FormControl,Validators} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-user-info',
  imports: [ReactiveFormsModule], 
  templateUrl: './edit-user-info.component.html',
  styleUrl: './edit-user-info.component.css'
})
export class EditUserInfoComponent implements OnInit { 
  editUserInfoForm: FormGroup= new FormGroup({
    name: new FormControl("",[Validators.required, Validators.minLength(3), Validators.maxLength(20)]),
    email: new FormControl("",[Validators.required, Validators.email]),
    phone: new FormControl("",[Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]),
  });
  
  responseErrorMessage: string = "";
  isLoading=false;

  constructor(private authService: AuthService, private router: Router) {} 

  ngOnInit(): void {
    
    if (this.authService.currentUserNameSubject.value) {
      this.editUserInfoForm.get('name')?.setValue(this.authService.currentUserNameSubject.value);
    }
  }
  
  handleEditUserInfo(){
    this.isLoading = true; 
    this.responseErrorMessage = "";
    
    if (this.editUserInfoForm.valid) {
      this.authService.updateUserData(this.editUserInfoForm.value).subscribe({ 
        next: (response) => {
          this.isLoading = false;
          if (response.message === "success") {
            this.authService.currentUserNameSubject.next(this.editUserInfoForm.get('name')?.value); 
            alert("Your information has been updated successfully!");
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.responseErrorMessage = err.error.errors?.msg || err.error.message || "Invalid data entered. Please check."; 
        }
      });
    } else {
      this.isLoading = false;
    }
  }
}
