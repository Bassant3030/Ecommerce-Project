import { AbstractControl , ValidationErrors} from "@angular/forms";

export function passwordMatch(registerForm:AbstractControl):null|ValidationErrors{
    let password = registerForm.value.password;
    let rePassword = registerForm.value.rePassword;
    if(password==rePassword)
    {
        return null;
    }

    return {passwordMisMatch:true}
}