import { CartResponseData } from "./cart-response-data";
export interface CartResponse {
    cardId: string,
    data:CartResponseData,
    numOfCartItems:number,
    status: string
}
