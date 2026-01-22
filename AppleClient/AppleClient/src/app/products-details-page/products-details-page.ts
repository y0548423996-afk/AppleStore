import { Component, OnInit } from '@angular/core';
import { ProductClass } from '../Moduls/ProductClass/product-class';
import { ProductsService } from '../servies-products';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
    import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products-details-page',
  imports: [CommonModule],
  templateUrl: './products-details-page.html',
  styleUrl: './products-details-page.css',
})
export class ProductsDetailsPage implements OnInit {
  product!: ProductClass | null;
  selectedColorName: string = ''; // המשתנה ששומר את הצבע הנבחר

  constructor(
    private ProductsService: ProductsService,
    private Route: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.product = this.ProductsService.getSelectedProduct();
    // אם יש צבעים זמינים, בחר את הראשון כברירת מחדל
    if (this.product && this.product.availableColors && this.product.availableColors.length > 0) {
      this.selectedColorName = this.getColorName(this.product.availableColors[0]);
      // עדכן את המוצר עם הצבע הראשון
      this.product.colorName = this.selectedColorName;
    }
 const model = this.route.snapshot.paramMap.get('model');
  console.log(model);

  }

  // פונקציה חדשה לבחירת צבע
  selectColor(colorObj: any): void {
    const colorName = this.getColorName(colorObj);
    this.selectedColorName = colorName;
    
    // עדכן את שדה ColorName במוצר
    if (this.product) {
      this.product.colorName = colorName;
    }
    
    console.log('צבע נבחר:', colorName);
  }

  // פונקציה שבודקת אם הצבע הנוכחי הוא הצבע הנבחר
  isColorSelected(colorObj: any): boolean {
    return this.getColorName(colorObj) === this.selectedColorName;
  }

  addToBasket(product: ProductClass) {
    // ודא שהצבע הנבחר נשמר במוצר לפני ההוספה לסל
    if (this.selectedColorName) {
      product.colorName = this.selectedColorName;
    }
    this.ProductsService.AddProduct(product);
  }

  goBack() {
    this.Route.navigate(['/products']);
  }

  getColorName(colorObj: any): string {
    return colorObj?.colorName || '';
  }

  getColorClass(colorObj: any): string {
    const colorName = this.getColorName(colorObj);
    return colorName ? 'color-' + colorName.toLowerCase() : '';
  }

  getImageUrl(): string {
    if (!this.product || !this.product.imageUrl) return '';
   
    // אם יש צבע נבחר, חפש את הצבע התואם במערך
    if (this.selectedColorName && this.product.availableColors) {
      const matchingColor = this.product.availableColors.find(color =>
        color.colorName === this.selectedColorName
      );
     
      // אם נמצא צבע תואם עם imageUrl, השתמש בו
      if (matchingColor && matchingColor.imageUrl) {
        let cleanPath = matchingColor.imageUrl.replace('/wwwroot', '').replace('wwwroot/', '');
        if (!cleanPath.startsWith('/')) {
          cleanPath = '/' + cleanPath;
        }
        return `https://localhost:7226${cleanPath}`;
      }
    }
   
    // אם לא נמצא צבע תואם, השתמש בתמונה המקורית
    let cleanPath = this.product.imageUrl.replace('/wwwroot', '').replace('wwwroot/', '');
    if (!cleanPath.startsWith('/')) {
      cleanPath = '/' + cleanPath;
    }
    return `https://localhost:7226${cleanPath}`;
  }
}

