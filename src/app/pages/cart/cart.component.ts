

import { CartService } from './../../services/cart.service';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { CartResponse } from '../../interfaces/cart-response';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartDetatils: CartResponse | null = null;
  isLoading: boolean = false;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {  
    this.isLoading = true;
    this.cartService.getLoggedUserCart().subscribe({
      next: (response) => {
        console.log("🎯 CART DATA:", response);
        console.log("📦 Products array:", response.data?.Products);
        console.log("🛒 Full data structure:", response.data);
        this.cartDetatils = response;
        this.isLoading = false;
      }
    })
  }
  

  deleteCartItem(id: string) {
    this.cartService.removeSpecificCartItem(id).subscribe({
      next: (response: CartResponse) => {
        console.log(response);
        this.cartDetatils = response;
        this.cartService.numOfCartItemsSubject.next(response.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  updateProductQuantity(id: string, count: number) {
    this.cartService.updateCartProductQuality(id, count).subscribe({
      next: (response) => {
        console.log(response);
        this.cartDetatils = response;
        this.cartService.numOfCartItemsSubject.next(response.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  clearCart() {
    this.cartService.removeAllCartItems().subscribe({
      next: (response) => {
        console.log(response);
        this.cartDetatils = null;
        this.cartService.numOfCartItemsSubject.next(0);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
