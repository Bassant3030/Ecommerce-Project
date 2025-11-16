import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { PLATFORM_ID } from '@angular/core'; 
import { isPlatformBrowser } from '@angular/common'; 

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID); 

  if (isPlatformBrowser(platformId)) { 
    if (localStorage.getItem("applicationToken")) {
      return true;
    }
  } else {
   
    router.navigate(['/login']);
    return false;
  }

  router.navigate(['/login']);
  return false;
};
