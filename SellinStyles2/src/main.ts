import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app/app.component';

// Pages
import { HomeComponent } from './app/pages/home/home.component';
import { MenComponent } from './app/pages/men/men.component';
import { WomenComponent } from './app/pages/women/women.component';
import { KidsComponent } from './app/pages/kids/kids.component';
import { AccessoriesComponent } from './app/pages/accessories/accessories.component';
import { FootwearComponent } from './app/pages/footwear/footwear.component';
import { AboutComponent } from './app/pages/about/about.component';
import { ContactComponent } from './app/pages/contact/contact.component';
import { LoginComponent } from './app/pages/login/login.component';
import { RegisterComponent } from './app/pages/register/register.component';
import { Help1Component } from './app/pages/help1/help1.component';
import { ProfileComponent } from './app/pages/profile/profile.component';
import { PaymentComponent } from './app/pages/payment/payment.component';
import { CartComponent } from './app/pages/cart/cart.component';
import { AdminDashboardComponent } from './app/pages/admindashboard/admindashboard.component';
import { ProductorderComponent } from './app/pages/productorder/productorder.component';
import { RegisteredUsersComponent } from './app/pages/registeredusers/registeredusers.component';
import { AdminSettingsComponent } from './app/pages/adminsettings/adminsettings.component';
import { ProductComponent } from './app/pages/product/product.component';
import { AdminLoginComponent } from './app/pages/adminlogin/adminlogin.component';
import { ItemsComponent } from './app/pages/items/items.component';
import { ProductsComponent } from './app/pages/products/products.component';
import { MyorderComponent } from './app/pages/myorder/myorder.component';

// Define routes
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'men', component: MenComponent },
  { path: 'women', component: WomenComponent },
  { path: 'kids', component: KidsComponent },
  { path: 'accessories', component: AccessoriesComponent },
  { path: 'footwear', component: FootwearComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'help1', component: Help1Component },
  { path: 'product', component: ProductComponent },
  { path: 'product', component: ProductComponent },
  { path: 'products', component: ProductsComponent },

  { path: 'profile', component: ProfileComponent },
  { path: 'payment', component: PaymentComponent },
{path:'myorder', component:MyorderComponent},
  { path: 'cart', component: CartComponent },
  { path: 'adminlogin', component: AdminLoginComponent},
  { path: 'admindashboard', component: AdminDashboardComponent },
  { path: 'productorder', component: ProductorderComponent },
  { path: 'items', component: ItemsComponent },
  { path: 'registeredusers', component: RegisteredUsersComponent },
  { path: 'adminsettings', component: AdminSettingsComponent },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(FormsModule, HttpClientModule), // ✅ Add this line
  ],
}).catch((err) => console.error(err));
