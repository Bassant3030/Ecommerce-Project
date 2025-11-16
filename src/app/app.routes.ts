import {NgModule} from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';  
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './pages/login/login.component';
import { BrandsComponent } from './pages/brands/brands.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProductsComponent } from './pages/products/products.component';
import { RegisterComponent } from './pages/register/register.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { VerifyCodeComponent } from './verify-code/verify-code.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { authGuard } from './guards/auth.guard';
import { noAuthGuard } from './guards/no-auth.guard';
import { confirmSavingFormGuard } from './guards/confirm-saving-form.guard';
import { ProfileComponent } from './profile/profile.component';
import { UpdateUserPasswordComponent } from './pages/update-user-password/update-user-password.component';
import { EditUserInfoComponent } from './pages/edit-user-info/edit-user-info.component';
import { ProductDetailsComponent } from './pages/product-details/product-details.component';
import { authInterceptor } from './interceptor/auth.interceptor';
import { ShippingAddressComponent } from './shipping-address/shipping-address.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { WishlistComponent } from './wishlist/wishlist.component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home',canActivate:[authGuard], component: HomeComponent},
    {path: 'login',canActivate:[noAuthGuard] ,canDeactivate:[confirmSavingFormGuard], component: LoginComponent},
    {path: 'brands',canActivate:[authGuard], component: BrandsComponent},
    {path: 'wishlist',canActivate:[authGuard], component: WishlistComponent},
    {path: 'profile',canActivate:[authGuard], component: ProfileComponent,
        children:[
            {path:"",redirectTo:"update-user-password",pathMatch:"full"},
            {path:"update-user-password",component:UpdateUserPasswordComponent},
            {path:"edit-user-info",component:EditUserInfoComponent}     
        ]},
    {path: 'product-details/:id', component: ProductDetailsComponent, canActivate:[authGuard]},    
    
{path: 'shipping-address/:id/:type', component: ShippingAddressComponent, canActivate:[authGuard]}, 
    
    {path: 'allorders', component: OrdersComponent, canActivate:[authGuard]}, 
    {path: 'categories',canActivate:[authGuard], component: CategoriesComponent},
    {path: 'cart',canActivate:[authGuard], component: CartComponent},
    {path: 'products',canActivate:[authGuard], component: ProductsComponent},
    {path: 'register',canActivate:[noAuthGuard],canDeactivate:[confirmSavingFormGuard], component: RegisterComponent},
    {path: 'forget-password',canActivate:[noAuthGuard], component: ForgetPasswordComponent},
    {path: 'verify-code',canActivate:[noAuthGuard], component: VerifyCodeComponent},
    {path: 'reset-password',canActivate:[noAuthGuard], component: ResetPasswordComponent},
    {path: '**', component: NotFoundComponent},

 ];

 @NgModule({
    imports: [RouterModule.forRoot(routes, {bindToComponentInputs:true}),FormsModule,ReactiveFormsModule,BrowserModule],
    providers: [provideHttpClient(withInterceptors([authInterceptor]))],
    exports: [RouterModule]
 })
export class AppRoutingModule { }
