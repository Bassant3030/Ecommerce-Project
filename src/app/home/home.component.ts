import { Component, OnInit, inject } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { ProductService } from '../services/product.service';
import { Product } from '../interfaces/products';
import { ProductComponent } from '../pages/product/product.component';
import { CategoriesSliderComponent } from "../pages/categories-slider/categories-slider.component";
@Component({
  selector: 'app-home',
  imports: [ProductComponent, CategoriesSliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  title = 'project1';
  
  productService = inject(ProductService);
  productsList: Product[] = [];

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        console.log("all products response", response);
        this.productsList = response.data;
      },
      error: (err) => {
        console.log("all products err", err);
      }
    });

    // أضيفي الـ check للمتصفح
    if (typeof window !== 'undefined') {
      let token = localStorage.getItem("applicationToken"); 
      let decodedToken: any = null; 

      if(token) {
        decodedToken = jwtDecode(token);
      }
      
      console.log(decodedToken);
    }
  }
}

