import { Product } from "./products";

export interface CartResponseProduct { 
    count:number,
    price:number,
    products:Product,
    _id:string
}
