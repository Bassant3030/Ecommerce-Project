import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Category } from '../../interfaces/category';

@Component({
  selector: 'app-categories-slider',
  imports: [CommonModule], 
  templateUrl: './categories-slider.component.html',
  styleUrl: './categories-slider.component.css'
})
export class CategoriesSliderComponent implements OnInit {
  productService = inject(ProductService);
  categoriesList: Category[] = [];

  ngOnInit(): void {
    this.productService.getAllCategories().subscribe({    
      next: (response: any) => {
        console.log("categories response", response);
        this.categoriesList = response.data;
      },
      error: (err: any) => {
        console.log("categories error", err);
      }
    });
  }

  getCategoryGroups() {
  const groups = [];
  for (let i = 0; i < this.categoriesList.length; i += 4) {
    groups.push(this.categoriesList.slice(i, i + 4));
  }
  return groups;
}
}
