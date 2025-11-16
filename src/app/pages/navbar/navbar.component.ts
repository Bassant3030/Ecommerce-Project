import { AuthService } from './../../services/auth.service';
import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  isLoggedInUser = false;
  currentUserName: string | null = null;
  numOfLoggedUserCartItems = 0;
  
  constructor(private authService: AuthService, private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.numOfCartItemsSubject.subscribe({
      next: (value: number) => { this.numOfLoggedUserCartItems = value }
    });

    this.cartService.getUpdatedCartItemsNumber();

    this.authService.isLoggedIn.subscribe({
      next: (value: boolean) => { this.isLoggedInUser = value }
    });

    this.authService.currentUserNameSubject.subscribe({
      next: (value: string | null) => { this.currentUserName = value }
    });
  }
  
  logOut() {
    this.authService.logOut();
  }
}