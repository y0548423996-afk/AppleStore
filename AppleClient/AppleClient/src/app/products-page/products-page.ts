import { CommonModule } from '@angular/common';
import { ProductsService } from '../servies-products';
import { ProductClass } from '../Moduls/ProductClass/product-class';
import { HttpClientModule } from '@angular/common/http';
import { Component, EventEmitter, OnInit, output } from '@angular/core';
import { BasketPage } from '../basket-page/basket-page';
import { Router } from '@angular/router';
import { log } from 'node:console';
import { ChangeDetectorRef } from '@angular/core';
import{ } from'../Moduls/ProductClass/product-class'; 





@Component({
  standalone: true,
selector: 'app-products-page',
  imports: [CommonModule,HttpClientModule],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})


export class ProductsPage implements OnInit{
Products: ProductClass[] = [];           // מערך שמכיל את כל המוצרים שהתקבלו מהשרת
filteredProducts: ProductClass[] = [];   // מערך שמכיל רק את המוצרים שאנחנו רוצים להציג אחרי סינון
isLoading: boolean = true;
selectedCategory: string = '';           // משתנה ששומר איזה קטגוריה נבחרה כרגע




  // הזרקת ה-DataService באמצעות ה-Constructor
  constructor(private productsService: ProductsService, private router: Router, private cdr: ChangeDetectorRef) {  
}


  ngOnInit() {
  // קוראים לפונקציה ששולפת את הנתונים מיד כשה-Component נטען
  this.fetchData();
 
  // האזנה למוצרים מהשירות - זה החדש וחשוב!
  this.productsService.products$.subscribe(products => {
    if (products && products.length > 0) {
      console.log('קיבלתי מוצרים חדשים מהשירות:', products);
      this.Products = products;
      this.filteredProducts = [...products];
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  });
 
  // האזנה לשינויים בסינון מהשירות
  this.productsService.filter$.subscribe(category => {
    if (category && category.trim() !== '') {
      console.log('התקבל סינון חדש:', category);
      setTimeout(() => {
        this.filterByCategory(category);
      }, 200);
    }
  });
}





  fetchData(): void {
    // ⬇️ השורה החשובה: קוראים לשירות ומבצעים Subscribe
    this.productsService.getAll().subscribe({


      next: (data) => {
  setTimeout(() => {
    this.Products = data;                    // שמירת כל המוצרים שהתקבלו מהשרת
    this.filteredProducts = [...data];       // בהתחלה מציג את כל המוצרים (ללא סינון)
    this.isLoading = false;
    this.cdr.detectChanges(); // 👈 מכריח רענ
    this.cdr.markForCheck();
  })},
     
      error: (err) => {
        // במקרה של שגיאה (למשל, CORS או בעיית רשת)
        this.isLoading = false;
        this.cdr.detectChanges(); // 👈 מכריח רענון
      },
      complete: () => {
        // כאשר הזרם הושלם (לא חובה, אבל מומלץ)
        console.log('שליפת נתונים הסתיימה.');
      }
    });
  }


trackByIndex(index: number, item: any) {
    return index;
  }


dividerImages = [
    'assets/images/מחשב-1 (3).jpg',
    'assets/images/אייפון-2.jpg',
    'assets/images/אייפד-3.jpg',
    'assets/images/מחשב-2 (0).jpg',
    'assets/images/אייפון-3.jpg',
    'assets/images/אייפד-1 (5).jpg',
    'assets/images/מחשב-3.jpg',
    'assets/images/אייפון-1 (9).jpg',
    'assets/images/מחשב-4 (1).jpg',
    'assets/images/אייפד-2 (5).jpg',
  ];




shouldShowDivider(i: number): boolean {
  if (!this.filteredProducts || this.filteredProducts.length < 2) return false; // בדיקה שיש לפחות 2 מוצרים מסוננים


  if (i >= this.filteredProducts.length - 1) return false; // בדיקה שזה לא המוצר האחרון


  const current = this.filteredProducts[i];     // המוצר הנוכחי מהרשימה המסוננת
  const next = this.filteredProducts[i + 1];    // המוצר הבא מהרשימה המסוננת


  if (!current || !next) return false; // בדיקה ששני המוצרים קיימים


  return current.model !== next.model; // החזרת true אם המודלים שונים (צריך מחיצה)
}




getDividerImage(i: number): string {
  if (!this.dividerImages || this.dividerImages.length === 0) return '';
  return this.dividerImages[i % this.dividerImages.length];
}




AddBasket(product: ProductClass) {
  // בדיקה: אם למוצר אין צבע נבחר (כי הוספנו מדף המוצרים ישירות)
  if (!product.colorName && product.availableColors && product.availableColors.length > 0) {
    // בחירת צבע ברירת מחדל: לוקח את הצבע הראשון מרשימת הצבעים הזמינים
    product.colorName = product.availableColors[0].colorName || 'ברירת מחדל';
  }
  // הוספת המוצר לסל (עם הצבע שנבחר או ברירת המחדל)
  this.productsService.AddProduct(product);
}


ShowDetails(product: ProductClass) {
  this.productsService.setSelectedProduct(product);
  console.log(product);
  this.router.navigate(['/ProductDetails', product.model]);
}




filterByCategory(category: string): void {
  // console.log('סינון לפי קטגוריה:', category);
  // console.log('כל המוצרים:', this.Products);
 
  this.selectedCategory = category;
 
  if (category === '' || category === 'כל המוצרים') {
    this.filteredProducts = [...this.Products];
  } else {
    this.filteredProducts = this.Products.filter(product => {
      if (!product || !product.categoryName) {
        console.log('מוצר ללא קטגוריה:', product);
        return false;
      }
      // השוואה מדויקת - שינוי מ-category ל-categoryName
      return product.categoryName.toLowerCase() === category.toLowerCase();
    });
  }
 
  console.log('מוצרים מסוננים:', this.filteredProducts.length);
  this.cdr.detectChanges();
}


sort(){
  this.filteredProducts.sort((a, b) => a.price - b.price); // מיון את המוצרים המסוננים (לא את כל המוצרים)
}



filterByPrice(max: string) {
  const maxPrice = Number(max);
  // console.log(maxPrice);
this.productsService.filterByPrice(maxPrice);
 setTimeout(() => {
    this.filteredProducts = [...this.productsService.Products];
    this.cdr.detectChanges();
  }, 300);
}



}


