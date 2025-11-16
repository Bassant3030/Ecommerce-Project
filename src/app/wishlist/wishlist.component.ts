import { Product } from '../interfaces/products';
import { CartService } from '../services/cart.service';
import { WishlistService } from './../services/wishlist.service';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from '../services/toastr.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { SliceTitlePipe } from '../pipes/slice-title.pipe';
import { AddEGPSkipTestsPipe } from '../pipes/add-egp.pipe';

@Component({
  selector: 'app-wishlist',
  imports: [CommonModule, SliceTitlePipe, AddEGPSkipTestsPipe],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent implements OnInit {

  isLoading = false;
  allWishListProducts: Product[] = []

  constructor(
    private _WishlistService: WishlistService,
    private _CartService: CartService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.isLoading = true;
    this.getWishlistData();
  }

  getWishlistData() {
    this._WishlistService.getUserWishlist().subscribe({
      next: (response: any) => {
        console.log(response);
        this.allWishListProducts = response.data;
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.isLoading = false;
        this.toastr.error('Failed to load wishlist');
      }
    });
  }

  addToCart(id: string) {
    this._CartService.addProductCart(id).subscribe({
      next: (response: any) => {
        console.log(response);
        this._CartService.numOfCartItemsSubject.next(response.numOfCartItems);
        this.toastr.success('Successfully added to cart!', 'Product Added!', {
          closeButton: true,
          timeOut: 3000,
          progressBar: true,
          progressAnimation: "increasing"
        });
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.toastr.error('Failed to add to cart');
      }
    });
  }

  removeItemFromWishlist(id: string) {
    this.isLoading = true;
    this._WishlistService.removeProductFromWishlist(id).subscribe({
      next: (response: any) => {
        console.log(response);
        this.toastr.info("Product deleted successfully from wishlist");
        this.getWishlistData();
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.isLoading = false;
        this.toastr.error('Failed to remove from wishlist');
      }
    });
  }
}