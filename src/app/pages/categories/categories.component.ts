import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  categoriesList: any[] = [];
  selectedCategory: string | null = null;
  subcategoriesList: any[] = [];
  isLoadingSubcategories = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAllCategories().subscribe({
      next: (response: any) => {
        this.categoriesList = response.data;
      }
    });
  }

  toggleSubcategories(categoryId: string) {
    if (this.selectedCategory === categoryId) {
      this.selectedCategory = null;
      this.subcategoriesList = [];
    } else {
      this.selectedCategory = categoryId;
      this.loadSubcategories(categoryId);
    }
  }

  loadSubcategories(categoryId: string) {
    this.isLoadingSubcategories = true;
    this.productService.getSubcategories(categoryId).subscribe({
      next: (response: any) => {
        this.subcategoriesList = response.data;
        this.isLoadingSubcategories = false;
      },
      error: (err) => {
        console.log('Error loading subcategories:', err);
        this.isLoadingSubcategories = false;
      }
    });
  }
}