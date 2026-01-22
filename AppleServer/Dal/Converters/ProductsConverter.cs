
using Dal.models;
//using Dal.Models1;
using DTO;
using System.Collections.Generic;
using System.Linq;


namespace Dal.Converters
{
    public class ProductsConverters
    {
        private readonly ProductColorConverters _colorConverter;
        private readonly  AppleContext db;

        public ProductsConverters(ProductColorConverters colorConverter, AppleContext db)
        {
            _colorConverter = colorConverter;
            this.db =db;  
        }


        public DTOProducts TODTO(Product p)
        {
            var dto = new DTOProducts
            {
                CategoryName = p.Category?.Name,
                Model = p.Model,
                Price = p.Price,
                Description = p.Description,
                ImageUrl = p.ImageUrl,
                ColorName=p.Color?.Name,
                AvailableColors = p.ProductColors?
                    .Select(pc => _colorConverter.TODTOCOLOR(pc))
                    .ToList() ?? new List<DTOProductColor>()
            };


            return dto;
        }


        public List<DTOProducts> TODTOLIST(List<Product> products)
        {
            return products.Select(p => TODTO(p)).ToList();
        }

        public Product TOENTITY(DTOProducts dto)
        {
            var color = db.Colors.FirstOrDefault(p => p.Name == dto.ColorName);
            var entity = new Product
            {
                Model = dto.Model,
                Price = dto.Price,
                Description = dto.Description,
                ImageUrl = dto.ImageUrl,
                ColorId = color?.ColorId ?? 0
            };


            // המרת צבעים (אם יש)
            if (dto.AvailableColors != null && dto.AvailableColors.Any())
            {
                entity.ProductColors = dto.AvailableColors
                    .Select(c => _colorConverter.TOCOLORENTITY(c))
                    .ToList();
            }
            else
            {
                entity.ProductColors = new List<ProductColor>();
            }

            return entity;
        }


    }
}







