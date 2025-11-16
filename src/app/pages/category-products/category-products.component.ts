import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductComponent } from "../product/product.component";
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../interfaces/products';

@Component({
  selector: 'app-category-products',
  imports: [CommonModule, ProductComponent],
  templateUrl: './category-products.component.html',
  styleUrl: './category-products.component.css'
})
export class CategoryProductsComponent implements OnInit {

  categoryId: string | null = '';
  allProducts: Product[] = [];
  isLoading = false;

  constructor(private _ProductService: ProductService, private _ActivatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.isLoading = true;
    this._ActivatedRoute.paramMap.subscribe((params) => {
      this.categoryId = params.get("id");
      if (this.categoryId) {
        this._ProductService.getProductsByCategory(this.categoryId).subscribe({
          next: (response: any) => {
            console.log(response);
            this.allProducts = response.data;
            this.isLoading = false;
          },
          error: (err: any) => {
            console.log(err);
            this.isLoading = false;
          }
        })
      }
    })
  }
}
