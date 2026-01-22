import { ChangeDetectorRef, Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductClass } from './Moduls/ProductClass/product-class';
import { HttpClientModule } from '@angular/common/http';
import { ProductsService } from './servies-products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None  // זה גורם ל-CSS להיות גלובלי

})
export class App {

  constructor(private productsService: ProductsService, private router: Router) {
     this.productsService.getAll().subscribe({
      next: (products) => {
        if (products && products.length > 0) {
          this.testProduct = products[0]; // קח את המוצר הראשון
          console.log('מוצר לבדיקה:', this.testProduct);
        }
      }
    });
   }
  protected readonly title = signal('Apple');

filter(selectedCategory: string){
  // console.log('App.ts - נלחץ על קטגוריה:', selectedCategory);
  
  this.productsService.filter(selectedCategory).subscribe({
    next: (products) => {
      console.log('קיבלתי מוצרים:', products);
      this.router.navigate(['/products']);
    },
    error: (err) => {  // הוסף את זה
      console.error('שגיאה:', err);
    }
  });
}

 testProduct: any = null; // הוסף את זה

  

  
}
 


















