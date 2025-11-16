import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../interfaces/products';

@Pipe({
  name: 'searchProduct'
})
export class SearchPipe implements PipeTransform {
  transform(list: Product[], term: string = '') {
    return list.filter((product) => 
      product.title.toLowerCase().includes(term.toLowerCase()) 
    );
  }
}
