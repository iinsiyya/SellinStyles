import { ApplicationConfig, NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch())
  ]
};


// App data for categories, products, theme, contact
export const AppConfigData = {
  
  appName: 'SellinStyles',
  theme: {
    primaryColor: '#6f4e37',   // coffee tone
    secondaryColor: '#ffffff', // white
    accentColor: '#d2691e',    // accent coffee
  },
  categories: [
    {
      name: 'Men',
      image: 'assets/category_men.jpeg',
      products: [
        { name: 'T-Shirt', price: 499, image: 'assets/mens/mens1.jpeg' },
        { name: 'Jacket', price: 1299, image: 'assets/mens/mens7.jpeg' },
        { name: 'Pants', price: 699, image: 'assets/mens/mens13.jpeg' },
        { name: 'Sweater', price: 899, image: 'assets/mens/mens19.jpeg' },
        { name: 'Coat', price: 499, image: 'assets/mens/mens25.jpeg' },
        { name: 'Shirt', price: 1799, image: 'assets/mens/mens31.jpeg' }
      ]
    },
    {
      name: 'Women',
      image: 'assets/category_women.jpeg',
      products: [
        { name: 'Dress', price: 1599, image: 'assets/wo/wo1.jpeg' },
        { name: 'Skirt', price: 899, image: 'assets/wo/wo7.jpeg' },
        { name: 'Blouse', price: 699, image: 'assets/wo/wo13.jpeg' },
        { name: 'Jumpsuit', price: 1499, image: 'assets/wo/wo19.jpeg' },
        { name: 'Cardigan', price: 1299, image: 'assets/wo/wo25.jpeg' },
        { name: 'Pants', price: 499, image: 'assets/wo/wo31.jpeg' }
      ]
    },
    {
      name: 'Kids',
      image: 'assets/category_kids.jpeg',
      products: [
        { name: 'Shirt', price: 399, image: 'assets/kids/kids1.jpeg' },
        { name: 'T-shirt', price: 499, image: 'assets/kids/kids7.jpeg' },
        { name: 'Dress', price: 299, image: 'assets/kids/kids13.jpeg' },
        { name: 'Sweater', price: 699, image: 'assets/kids/kids19.jpeg' },
        { name: 'Coat', price: 599, image: 'assets/kids/kids25.jpeg' },
        { name: 'Shorts', price: 899, image: 'assets/kids/kids31.jpeg' }
      ]
    },
    {
      name: 'Accessories',
      image: 'assets/category_accessories.jpeg',
      products: [
        { name: 'Handbag', price: 1499, image: 'assets/acc/acc1.jpeg' },
        { name: 'Watch', price: 999, image: 'assets/acc/acc7.jpeg' },
        { name: 'Sunglasses', price: 499, image: 'assets/acc/acc13.jpeg' },
        { name: 'Belt', price: 399, image: 'assets/acc/acc19.jpeg' },
        { name: 'Scarf', price: 299, image: 'assets/acc/acc25.jpeg' },
        { name: 'Jwellery', price: 599, image: 'assets/acc/acc31.jpeg' }
      ]
    },
    {
      name: 'Footwear',
      image: 'assets/category_footwear.jpeg',
      products: [
        { name: 'Sneakers', price: 1999, image: 'assets/fw/fw1.jpeg' },
        { name: 'Boots', price: 2499, image: 'assets/fw/fw7.jpeg' },
        { name: 'Sandals', price: 799, image: 'assets/fw/fw13.jpeg' },
        { name: 'Loafers', price: 1299, image: 'assets/fw/fw19.jpeg' },
        { name: 'Flip Flops', price: 399, image: 'assets/fw/fw25.jpeg' },
        { name: 'Heels', price: 1499, image: 'assets/fw/fw31.jpeg' }
      ]
    }
  ],
  contact: {
    email: 'support@sellinstyles.com',
    phone: '+91-99999 99999'
  }
};
