import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/products';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service'; 
import { ToastrService } from '../../services/toastr.service';   

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterModule],   
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  productId: string | null = null;
  productDetails: Product | null = null;

  constructor(
    private activatedRoute: ActivatedRoute, 
    private productService: ProductService,
    private cartService: CartService,   
    private wishlistService: WishlistService,   
    private toastr: ToastrService   
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        this.productId = params.get("id");
        if (this.productId != null) {
          this.productService.getProductDetails(this.productId).subscribe({
            next: (response: any) => {
              console.log(response);
              this.productDetails = response.data;
            },
            error: (err: any) => {
              console.log(err);
            }
          });
        }
      }
    });
  }


addToCart(productId: string) {
    this.cartService.addProductCart(productId).subscribe({
      next: (response: any) => {
        console.log(response);
        this.cartService.numOfCartItemsSubject.next(response.numOfCartItems);
        this.toastr.success('Product added to cart successfully!');
      },
      error: (err: any) => {
        console.log(err);
        this.toastr.error('Failed to add product to cart');
      }
    });
  }

  addToWishlist(productId: string) {
    this.wishlistService.addProductToWishlist(productId).subscribe({
      next: (response: any) => {
        console.log(response);
        this.toastr.success('Product added to wishlist successfully!');
      },
      error: (err: any) => {
        console.log(err);
        this.toastr.error('Failed to add product to wishlist');
      }
    });
  }
}

