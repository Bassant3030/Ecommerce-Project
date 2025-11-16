import { CartResponseProduct } from './cart-response-product';
import { Product } from './products';
export interface CartResponseData {
    cartOwner:string,
    Products:CartResponseProduct[],
    totalCartPrice:number,
    _id:string
}
