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
    public class CustomerDal : ICustomerDal
    {
        private readonly AppleContext db;
        private readonly CustomerConverter converter;
        private object covnerter;

        public CustomerDal(AppleContext db, CustomerConverter converter)
        {
            this.db = db;
            this.converter = converter;
        }



        public async Task<DTOCustomer> AddCustomer(DTOCustomer c)
        {
            var ifExist = await db.Customers
              .FirstOrDefaultAsync(customer => customer.Phone == c.Phone && customer.Email == c.Email);
              if (ifExist == null)
            { 
            // המרה מ-DTO ל-Entity כאן ב-DAL
            var customerEntity = converter.TOCUSTOMER(c);
               // שמירה בדאטאבייס
            db.Customers.Add(customerEntity);
            await db.SaveChangesAsync();
              // המרה חזרה מ-Entity ל-DTO
            return converter.TODTOCOSTOMER(customerEntity);
               }
            return null;        


        }

        public async Task<DTOCustomer> CheckIfExist(string email)
        {
            var entity = await db.Customers
                .FirstOrDefaultAsync(c =>  c.Email == email);


            // אם לא קיים – מחזירים null
            if (entity == null)
                return null;


            return converter.TODTOCOSTOMER(entity);
        }

    }
}




