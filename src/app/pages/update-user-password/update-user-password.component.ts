import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { passwordMatch } from '../../custom validators/password-match';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-user-password',
  imports: [ReactiveFormsModule],
  templateUrl: './update-user-password.component.html',
  styleUrl: './update-user-password.component.css'
})
export class UpdateUserPasswordComponent {
  UpdateUserPasswordForm: FormGroup = new FormGroup({
    currentPassword: new FormControl("", [Validators.required]), 
    password: new FormControl("", [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)]),
    rePassword: new FormControl("", [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)])
  }, { validators: passwordMatch });

  responseErrorMessage: string = "";
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  handleUpdateUserPassword() {
    this.isLoading = true;
    this.responseErrorMessage = "";

    if (this.UpdateUserPasswordForm.valid) {
      const passwordData = {
        currentPassword: this.UpdateUserPasswordForm.get('currentPassword')?.value,
        password: this.UpdateUserPasswordForm.get('password')?.value
      };

      console.log(' Sending password data:', passwordData);

      this.authService.updateUserPassword(passwordData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.message === "success") {
            alert("Your password has been changed successfully! Please log in again.");
            this.authService.logOut();
          }
        },
        error: (err) => {
          this.isLoading = false;
          console.log(' Full error:', err);
          this.responseErrorMessage = err.error.message || "Invalid current password";
        }
      });
    } else {
      this.isLoading = false;
    }
  }
}