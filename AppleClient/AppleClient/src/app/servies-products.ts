import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ProductClass } from './Moduls/ProductClass/product-class';

@Injectable({
  providedIn: 'root'
})

export class ProductsService {
  Products: ProductClass[] = [];
  isLoading: boolean = true;
  private readonly STORAGE_KEY = 'shopping_basket';
 
// BehaviorSubject למוצרים מהשרת
private productsSubject = new BehaviorSubject<ProductClass[]>([]);
products$ = this.productsSubject.asObservable();


  // BehaviorSubject שמתחיל עם הנתונים מ-LocalStorage
  private basketSubject = new BehaviorSubject<ProductClass[]>(this.loadFromStorage());
  // Observable לקריאה - זה מה שהקומפוננטות משתמשות בו
  basket$ = this.basketSubject.asObservable();

  // שמירת המוצר הנבחר
  private selectedProduct: ProductClass | null = null;
  // שמירת הקטגוריה שנבחרה ב-dropdown
  public selectedCategory: string = '';
 
  // BehaviorSubject לעדכון דף המוצרים כשמסננים
  private filterSubject = new BehaviorSubject<string>('');
  filter$ = this.filterSubject.asObservable();

  
 
  constructor(private http: HttpClient) {
    // שומר ל-LocalStorage כל פעם שהסל משתנה
    this.basket$.subscribe(basket => {
      this.saveToStorage(basket);
    });
  }

  // ========== LocalStorage ==========
 
  private loadFromStorage(): ProductClass[] {
    if (typeof window === 'undefined') return []; // בשביל SSR
   
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        console.log('📂 טענתי מ-LocalStorage:', JSON.parse(saved));
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('❌ שגיאה בטעינה:', error);
    }
    return [];
  }

  private saveToStorage(basket: ProductClass[]): void {
    if (typeof window === 'undefined') return; // בשביל SSR
   
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(basket));
    } catch (error) {
      console.error('❌ שגיאה בשמירה:', error);
    }
  }

  // ========== פונקציות מוצרים ==========
 
  getAll(): Observable<ProductClass[]> {
    return this.http.get<ProductClass[]>('/api/Products');
  }

  getByCategory(selectedCategory: string): Observable<ProductClass[]> {
  return this.http.get<ProductClass[]>(`/api/Products/${selectedCategory}`).pipe(
    tap(products => {
      console.log('שומר מוצרים בשירות:', products);
      this.productsSubject.next(products);
    })
  );
}


  // ========== פונקציות סל ==========
 
  AddProduct(product: ProductClass): void {
    const currentBasket = this.basketSubject.value;
    const newBasket = [...currentBasket, product];
    this.basketSubject.next(newBasket);
    this.setSelectedProduct(product);
  }

  GetBasket(): ProductClass[] {
    const basket = this.basketSubject.value;
    return basket;
  }

  RemoveProduct(index: number): void {
    const currentBasket = this.basketSubject.value;
    const newBasket = [...currentBasket];
    newBasket.splice(index, 1);
    this.basketSubject.next(newBasket);
  }

  ClearBasket(): void {
    this.basketSubject.next([]);
  }

  GetBasketCount(): number {
    return this.basketSubject.value.length;
  }

  GetTotalPrice(): number {
    return this.basketSubject.value.reduce((sum, product) => sum + product.price, 0);
  }

  // ========== פונקציות מוצר נבחר ==========
 
  setSelectedProduct(product: ProductClass): void {
    this.selectedProduct = product;
  }

  getSelectedProduct(): ProductClass | null {
    return this.selectedProduct;
  }
 
  // פונקציה לסינון מוצרים - נקראת מ-app.ts
  filterProducts(category: string): void {
    console.log('שירות - סינון לפי:', category);
    if (category && category.trim() !== '') { // רק אם הקטגוריה לא ריקה
      this.filterSubject.next(category); // שליחת הקטגוריה לכל המאזינים
    }
  }

  filter(selectedCategory: string): Observable<ProductClass[]> {
    // הפונקציה מקבלת את הערך שנבחר מה-HTML ומחזירה Observable
    return this.getByCategory(selectedCategory).pipe(
      tap((data) => {
        this.Products = data;
        this.isLoading = false;
        console.log('שליפת נתונים הסתיימה:', data);
      })
    );
  }


  
  
  //פונקצית סינון לפי מחיר
  filterByPrice(maxPrice:number){
    this.http.get<ProductClass[]>(`/api/Products/ByPrice/${maxPrice}`).subscribe({
      next: (data) => {
        setTimeout(() => {
          this.Products = data;
          this.isLoading = false;
        })
      },
      error: (err) => {
        // במקרה של שגיאה (למשל, CORS או בעיית רשת)
        this.isLoading = false;
      },
      complete: () => {
        // כאשר הזרם הושלם (לא חובה, אבל מומלץ)
        console.log('שליפת נתונים הסתיימה.');
      }
    });
  }


}
