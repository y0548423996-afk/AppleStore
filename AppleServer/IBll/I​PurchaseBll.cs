using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IBll
{
    public interface I​PurchaseBll
    {
        public Task<DTOPurchase> AddPurchase(DTOCustomer c, List<DTOProducts> p);

    }
}
