import { WishlistService } from './../../services/wishlist.service';
import { Component, Input, OnInit } from '@angular/core';
import { Product } from '../../interfaces/products';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { SliceTitlePipe } from '../../pipes/slice-title.pipe';
import { AddEGPSkipTestsPipe } from '../../pipes/add-egp.pipe';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-product',
  imports: [RouterModule, SliceTitlePipe, AddEGPSkipTestsPipe],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  @Input() product!: Product;

  wishlistProductsIdsList: string[] = []

  constructor(
    private _CartService: CartService,
    private toastr: ToastrService,
    private _WishlistService: WishlistService
  ) { }

  ngOnInit(): void {
    this._WishlistService.wishListProductsIds.subscribe((idsList) => { this.wishlistProductsIdsList = idsList });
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

  addToWishlist(productId: string) { 
    this._WishlistService.addProductToWishlist(productId).subscribe({
      next: (response: any) => {
        console.log(response);
        this.toastr.success(response.message, "Product Added!");
        this._WishlistService.wishListProductsIds.next(response.data);
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.toastr.error('Failed to add to wishlist');
      }
    });
  }

  isWishlistProduct(id: string) {
    return this.wishlistProductsIdsList.includes(id);
  }
}
