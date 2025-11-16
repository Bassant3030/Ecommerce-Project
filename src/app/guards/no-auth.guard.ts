import { CanActivateFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core'; 
import { isPlatformBrowser } from '@angular/common'; 

export const noAuthGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID); 

  if (isPlatformBrowser(platformId)) {
    if (localStorage.getItem("applicationToken")) {
      router.navigate(['/home']);
      return false;
    }
  }
  
  return true;
};