
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  numOfCartItemsSubject = new BehaviorSubject<number>(0);
  private platformId = inject(PLATFORM_ID);
  headers: any = {};

  constructor(private httpClient: HttpClient) {
    if (isPlatformBrowser(this.platformId)) {
      this.headers = { token: localStorage.getItem("applicationToken") };
    }
  }

  addProductCart(id: string): Observable<any> {
    return this.httpClient.post(`https://ecommerce.routemisr.com/api/v1/cart`, { productId: id }, { headers: this.headers });
  }

  getLoggedUserCart(): Observable<any> {
    return this.httpClient.get(`https://ecommerce.routemisr.com/api/v1/cart`, { headers: this.headers });
  }

  removeSpecificCartItem(id: string): Observable<any> {
    return this.httpClient.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, { headers: this.headers });
  }

  updateCartProductQuality(id: string, quantity: number): Observable<any> {
    return this.httpClient.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, { quantity: quantity }, { headers: this.headers });
  }

  removeAllCartItems(): Observable<any> {
    return this.httpClient.delete(`https://ecommerce.routemisr.com/api/v1/cart`, { headers: this.headers });
  }

  getUpdatedCartItemsNumber() {
    this.getLoggedUserCart().subscribe({
      next: (response) => {
        this.numOfCartItemsSubject.next(response.numOfCartItems);
      }
    });
  }
}
