import { Component, Input, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { OrderService } from '../services/order.service';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-shipping-address',
  imports: [ReactiveFormsModule],  
  templateUrl: './shipping-address.component.html',
  styleUrl: './shipping-address.component.css'
})
export class ShippingAddressComponent {
  @Input() id!: string;
  @Input() type!: string;
  
  shippingAddressForm = new FormGroup({
    details: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
  });

  orderService = inject(OrderService);
  cartService = inject(CartService);
  router = inject(Router);

  redirectUserToPaymentPage(url: string) {
    window.location.href = url;
  }

  onlinePayment() {
    if (this.type == "cash") {
      this.orderService.cashOrder(this.shippingAddressForm.value, this.id).subscribe({
        next: (response) => {
          console.log(response);
          this.cartService.numOfCartItemsSubject.next(0);
          this.router.navigate(['/allorders']);
        },
        error: (err) => {
          console.log(err);
          this.router.navigate(['/cart']);
        }
      });
    } else if (this.type == "card") {
      this.orderService.checkoutSession(this.shippingAddressForm.value, this.id).subscribe({
        next: (response) => {
          console.log(response);
          this.redirectUserToPaymentPage(response.session.url);
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}