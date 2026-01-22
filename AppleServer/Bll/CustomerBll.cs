using DTO;
using IBll;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace Bll
{
    public class CustomerBll : ICustomerBll
    {


        IDal.ICustomerDal c;
        public CustomerBll(IDal.ICustomerDal c)
        {
            this.c = c;
        }

        public async Task<DTOCustomer> AddCustomer(DTOCustomer Dc)
        {
            // שליחה ישירות ל-DAL עם ה-DTO
            return await c.AddCustomer(Dc);
        }
        public async Task<DTOCustomer> CheckIfExist(string email)
        {
            var existing = await c.CheckIfExist(email);
            if (existing != null)
            {
                return existing;
            }
            return null;
        }








    }
}




