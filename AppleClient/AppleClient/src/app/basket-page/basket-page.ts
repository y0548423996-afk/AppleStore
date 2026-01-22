import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProductClass } from '../Moduls/ProductClass/product-class';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../servies-products';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';


@Component({
  selector: 'app-basket-page',
  imports: [CommonModule],
  templateUrl: './basket-page.html',
  styleUrl: './basket-page.css',
  standalone: true
})
export class BasketPage implements OnInit, OnDestroy {
  Basket: ProductClass[] = [];
  private subscription!: Subscription;
 
  constructor(private productsService: ProductsService,private router: Router) {


  }


  ngOnInit() {
    console.log('BasketPage נטען!'); // לוג לבדיקה
   
    // טוען את הסל הקיים מיד
    this.Basket = this.productsService.GetBasket();
    console.log('סל נטען:', this.Basket);
   
    // מאזין לשינויים עתידיים
    this.subscription = this.productsService.basket$.subscribe(basket => {
      this.Basket = [...basket]; // יוצר עותק חדש
    });
  }


  ngOnDestroy() {
    // מנקה את ה-subscription כשהקומפוננטה נהרסת
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }


  // הסרת מוצר מהסל
  RemoveProduct(index: number): void {
    this.productsService.RemoveProduct(index);
  }


  // חישוב סכום כולל
  GetTotalPrice(): number {
    return this.productsService.GetTotalPrice();
  }


  // ניקוי הסל
  ClearBasket(): void {
    if (confirm('האם אתה בטוח שברצונך לרוקן את הסל?')) {
      this.productsService.ClearBasket();
    }
  }
  ForPayment(){
    if(this.GetTotalPrice()<10000)
      this.router.navigate(['/Payment']);
    else
      alert("סכום הקניה עולה על 10000 שח")
  }
}



