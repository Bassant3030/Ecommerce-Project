import { CanDeactivateFn } from '@angular/router';
import { RegisterComponent } from '../pages/register/register.component';
import { LoginComponent } from '../pages/login/login.component';

export const confirmSavingFormGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
 if(component instanceof RegisterComponent || component instanceof LoginComponent){
  component.canDeactivate();
 }

  return true;
};

