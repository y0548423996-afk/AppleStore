import { Component } from '@angular/core';
import { ProductClass } from '../Moduls/ProductClass/product-class';
import { CustomerClass } from '../Moduls/CustomerClass/customer-class';
import {ServiceCustomers} from '../service-customers';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-complete',
  imports: [],
  templateUrl: './order-complete.html',
  styleUrl: './order-complete.css',
})
export class OrderComplete {

  constructor(private ServiceCustomers:ServiceCustomers, private router: Router) { }  
ngOnInit(): void {//פונקציה שנטענת עם טעינת הקומפוננטה  
this.SaveBasketAndCustomer();//שומרת את פרטי הלקוח והסל בלוקאל סטורג' 

}
product: ProductClass[] = [];

customer!: CustomerClass;
SaveBasketAndCustomer() {
  const productsStr = localStorage.getItem('shopping_basket');
  const customerStr = localStorage.getItem('currentCustomer');

  if (productsStr) {
    this.product = JSON.parse(productsStr) as ProductClass[];
  }

  if (customerStr) {
    this.customer = JSON.parse(customerStr) as CustomerClass;
  }
  
  const obj= new ProductAndCustomer(this.customer,this.product);
  //שליחה לשרתתת
  this.ServiceCustomers.AddPurchase(obj).subscribe({
  next: (res) => {
    console.log('ההזמנה נשמרה בהצלחה:', res);
  },
  error: (err) => {
    console.error('שגיאה בשליחת ההזמנה:', err);
  }
});

  localStorage.removeItem('shopping_basket');//מנקה את הסל בלוקאל סטורג'
  // localStorage.removeItem('currentCustomer');//מנקה את פרטי הלקוח בלוקאל סטורג'


}



goToHome() {
    this.router.navigate(['/']); 
  }
}

export class ProductAndCustomer {
  customer: CustomerClass;
  products: ProductClass[];
  constructor(customer: CustomerClass, products: ProductClass[]) {
    this.customer = customer;
    this.products = products;
  }




}



