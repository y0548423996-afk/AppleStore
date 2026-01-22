using DTO;
using IBll;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Bll
{
    public class _​PurchaseBll: IPurchaseBll
    {
        IDal.IPurchaseDal p;
        public _PurchaseBll(IDal.IPurchaseDal p)
        {
            this.p = p;
        }
        public async Task<DTOPurchase> AddPurchase(DTOCustomer dc, List<DTOProducts> dp)
        {
// שליחה ישירות ל-DAL עם ה-DTO
            return await p.AddPurchase(dc,dp);
        }
        


    }
}

