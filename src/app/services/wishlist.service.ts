import { Product } from './../interfaces/products';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  wishListProductsIds = new BehaviorSubject<string[]>([])
  
  constructor(private _HttpClient: HttpClient) {
    this.getUserWishlist().subscribe({
      next: (response: any) => {
        console.log(response);
        this.wishListProductsIds.next((response.data as Product[]).map((product) => product._id));
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  getUserWishlist(): Observable<any> { 
    return this._HttpClient.get("https://ecommerce.routemisr.com/api/v1/wishlist");
  }

  addProductToWishlist(productId: string): Observable<any> {
    return this._HttpClient.post("https://ecommerce.routemisr.com/api/v1/wishlist", {
      productId: productId
    });
  }

  removeProductFromWishlist(productId: string): Observable<any> {
    return this._HttpClient.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`);
  }
}

