import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ProductsPage } from './products-page/products-page';
import { ProductsDetailsPage } from './products-details-page/products-details-page';
import { BasketPage } from './basket-page/basket-page';
import { PaymentPage} from './payment-page/payment-page'; 
import { OrderComplete } from './order-complete/order-complete';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'products', component: ProductsPage },
  { path: 'BasketPage', component: BasketPage },
  { path: 'Payment', component: PaymentPage},
  {path: 'OrderComplete', component: OrderComplete},
{path: 'ProductDetails/:model', component: ProductsDetailsPage },
];