import { HttpInterceptorFn } from '@angular/common/http';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let token = null;
  
  if (typeof window !== 'undefined' && window.localStorage) {
    token = localStorage.getItem('applicationToken');
  }

  if (token != null) {
    let clonedRequest = req.clone({
      headers: req.headers.set('token', token)
    });
    return next(clonedRequest);
  }

  return next(req);
};

