import { ProductColor } from "../ProductColorClass/product-color";

export class ProductClass {

     constructor(
    public categoryName : string,
    public model: string,
    public price: number,
    public availableColors: ProductColor[],
    public description: string,
    public imageUrl: string,
    public colorName?: string 
    
  ) {}
}
