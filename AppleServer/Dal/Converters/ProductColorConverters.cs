
using Dal.models;
//using Dal.Models1;
using DTO;


namespace Dal.Converters
{
    public class ProductColorConverters
    {
        public ProductColorConverters() { }


        public DTOProductColor TODTOCOLOR(ProductColor p)
        {
            return new DTOProductColor
            {
                ProductColorId = p.ProductColorId,
                ProductId = p.ProductId,
                Model = p.Model,
                ColorName = p.Color.Name,
                ImageUrl = p.ImageUrl
            };
        }

        public ProductColor TOCOLORENTITY(DTOProductColor dto)
        {
            return new ProductColor
            {
                ProductColorId = dto.ProductColorId,
                ProductId = dto.ProductId,
                Model = dto.Model,
                ImageUrl = dto.ImageUrl,

                // יצירת אובייקט Color (במידה וצריך)
                Color = new Color
                {
                    Name = dto.ColorName
                }
            };
        }
    }
}







