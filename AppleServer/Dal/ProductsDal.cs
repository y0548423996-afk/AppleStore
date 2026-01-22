using Dal.Converters;
using Dal.models;
using DTO;
using IDal;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Dal
{
    public class ProductsDal : IProductsDal
    {
        private readonly AppleContext _db;
        private readonly ProductsConverters _converter;


        public ProductsDal(AppleContext db, ProductsConverters converter)
        {
            _db = db;
            _converter = converter;
        }

        public async Task<List<DTOProducts>> SelectAll()
        {
            // 1. שלוף את כל המוצרים עם הקטגוריה
            var products = await _db.Products
                .Include(p => p.Category)
                .ToListAsync();

            // 2. שלוף את כל צבעי המוצרים
            var productColors = await _db.ProductColors
                .Include(pc => pc.Color) // כדי לקבל את שם הצבע
                .ToListAsync();

            // 3. חבר לכל מוצר את כל הצבעים שמתאימים ל-Model שלו
            foreach (var p in products)
            {
                p.ProductColors = productColors
                    .Where(pc => pc.Model == p.Model)
                    .ToList();
            }

            // 4. המר את המוצרים ל-DTO
            return _converter.TODTOLIST(products);
        }

        public async Task<List<DTOProducts>> GetByCategory(string category)
        {
            // 1. שליפת מוצרים לפי קטגוריה
            var products = await _db.Products
                .Include(p => p.Category)
                .Where(p => p.Category.Name == category)
                .ToListAsync();

            // 2. שליפת כל צבעי כל המוצרים
            var allColors = await _db.ProductColors
                .Include(pc => pc.Color)
                .ToListAsync();

            // 3. התאמת צבעים לכל מוצר לפי Model (בדיוק כמו ב-SelectAll)
            foreach (var p in products)
            {
                p.ProductColors = allColors
                    .Where(pc => pc.Model == p.Model)
                    .ToList();
            }

            // 4. המרה ל-DTO
            return _converter.TODTOLIST(products);
        }

        public async Task<List<DTO.DTOProducts>> GetByPrice(int Price)
        {
            // 1. שליפת מוצרים לפי קטגוריה
            var products = await _db.Products
                .Include(p => p.Category)
                .Where(p => p.Price<= Price)
                .ToListAsync();

            // 2. שליפת כל צבעי כל המוצרים
            var allColors = await _db.ProductColors
                .Include(pc => pc.Color)
                .ToListAsync();

            // 3. התאמת צבעים לכל מוצר לפי Model (בדיוק כמו ב-SelectAll)
            foreach (var p in products)
            {
                p.ProductColors = allColors
                    .Where(pc => pc.Model == p.Model)
                    .ToList();
            }

            // 4. המרה ל-DTO
            return _converter.TODTOLIST(products);

        }
    }
}
