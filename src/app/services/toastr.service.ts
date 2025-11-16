import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastrService {
  
  success(message: string, title?: string, options?: any) {
    console.log(' Success:', title, message);
  }

  error(message: string, title?: string, options?: any) {
    console.log(' Error:', title, message);
  }

  info(message: string, title?: string, options?: any) {
    console.log('ℹ Info:', title, message);
  }

  warning(message: string, title?: string, options?: any) {
    console.log(' Warning:', title, message);
  }
}