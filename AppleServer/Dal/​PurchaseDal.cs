using Dal.Converters;
using Dal.models;
//using Dal.Models1;
using DTO;
using IDal;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dal
{
    public class _PurchaseDal : IPurchaseDal
    {
        private readonly AppleContext db;
        private readonly CustomerConverter converterCustomer;
        private readonly ProductsConverters converterProducts;
        private readonly PurchaseConverter converterPurchase;

        public _PurchaseDal(
            AppleContext db,
            CustomerConverter converterCustomer,
            ProductsConverters converterProducts,
            PurchaseConverter converterPurchase)
        {
            this.db = db;
            this.converterCustomer = converterCustomer;
            this.converterProducts = converterProducts;
            this.converterPurchase = converterPurchase;
        }


        public async Task<DTOPurchase> AddPurchase(DTOCustomer dc, List<DTOProducts> dp)
        {
            // המרת DTO ל-Entity של לקוח
            var CustomerEntity = converterCustomer.TOCUSTOMER(dc);

            // 1. בדיקה אם הלקוח כבר קיים
            var entity = await db.Customers
                .FirstOrDefaultAsync(c => c.Phone == CustomerEntity.Phone &&
                                          c.Email == CustomerEntity.Email);

            int id;

            // 2. אם הלקוח קיים
            if (entity != null)
            {
                id = entity.CustomerId;
            }
            else
            {
                // 3. אם לא קיים – מוסיפים ושומרים כדי לקבל ID
                db.Customers.Add(CustomerEntity);
                await db.SaveChangesAsync();
                id = CustomerEntity.CustomerId;
            }

            // יצירת רכישה חדשה
            var purchaseEntity = new Purchase
            {
                CustomerId = id,
                Date = DateOnly.FromDateTime(DateTime.Now),
                TotalAmount = dp.Sum(p => p.Price)
            };

             


            if (purchaseEntity.TotalAmount!=0)
            {
                db.Purchases.Add(purchaseEntity);
                await db.SaveChangesAsync();
            




            int newPurchaseId = purchaseEntity.PurchaseId;

            // הוספת PurchaseDetails עבור כל מוצר שנרכש
            foreach (var p in dp)
            {
                // שליפת מוצר לפי Model
                var productEntity = await db.Products
                    .AsNoTracking()
                    .FirstOrDefaultAsync(prod => prod.Model == p.Model);

                if (productEntity == null)
                    throw new InvalidOperationException(
                        $"Product with Model '{p.Model}' not found in the database."
                    );

                // שליפת צבע לפי ColorName
                var colorEntity = await db.Colors
                    .AsNoTracking()
                    .FirstOrDefaultAsync(c => c.Name == p.ColorName);

                if (colorEntity == null)
                    throw new InvalidOperationException(
                        $"Color '{p.ColorName}' not found in the database."
                    );

                // יצירת שורת רכישה
                var purchaseDetail = new PurchaseDetail
                {
                    PurchaseId = newPurchaseId,
                    ProductId = productEntity.ProductId,
                    Quantity = 1,
                    ColorId = colorEntity.ColorId
                };

                db.PurchaseDetails.Add(purchaseDetail);
            }
            }
            await db.SaveChangesAsync();

            // המרה חזרה ל־DTO
            return converterPurchase.TODTOPURCHASE(purchaseEntity);
        }
       
    }
     
    }


