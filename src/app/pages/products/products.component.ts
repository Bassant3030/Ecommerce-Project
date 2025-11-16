import { Component, OnInit } from '@angular/core';
import { Product } from '../../interfaces/products';
import { ProductService } from '../../services/product.service';  
import { FormsModule } from '@angular/forms'; 
import { ProductComponent } from '../product/product.component'; 
import { SearchPipe } from '../../pipes/search.pipe'; 

@Component({
  selector: 'app-products',
  imports: [FormsModule, ProductComponent, SearchPipe],  
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{
  productsList: Product[]=[];
  searchTerm:string='';
  
 constructor(private productService:ProductService){}
 
  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next:(response)=>{
        console.log(response);
        this.productsList=response.data;
      }
    })
  }
}