import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { KidsComponent } from './pages/kids/kids.component';
import { AccessoriesComponent } from './pages/accessories/accessories.component';
import { FootwearComponent } from './pages/footwear/footwear.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { Help1Component } from './pages/help1/help1.component';
import { AdminSettingsComponent } from './pages/adminsettings/adminsettings.component';
import { ProductorderComponent } from './pages/productorder/productorder.component';
import { RegisteredUsersComponent } from './pages/registeredusers/registeredusers.component';
import { AdminDashboardComponent } from './pages/admindashboard/admindashboard.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProductComponent } from './pages/product/product.component';
import { AdminLoginComponent } from './pages/adminlogin/adminlogin.component';
import { ItemsComponent } from './pages/items/items.component';
import { UpdateproductComponent } from './updateproduct/updateproduct.component';
import { ProductsComponent } from './pages/products/products.component';
import { MyorderComponent } from './pages/myorder/myorder.component';



export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'kids', component: KidsComponent },
    { path: 'accessories', component: AccessoriesComponent },
    { path: 'footwear', component: FootwearComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'help1', component: Help1Component },
    { path: 'items', component: ItemsComponent },
    { path: 'productorder', component: ProductorderComponent },
    { path: 'product', component: ProductComponent },
    { path: 'registeredusers', component: RegisteredUsersComponent },
    { path: 'adminsettings', component: AdminSettingsComponent },
    { path: 'admindashboard', component: AdminDashboardComponent },
    { path: 'cart', component: CartComponent },
    { path: 'adminlogin', component: AdminLoginComponent },
    { path: 'updateproduct', component: UpdateproductComponent },
    { path: 'products/:oid', component: ProductsComponent },
    {path:'myorder', component:MyorderComponent}



];
