using Dal.models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dal.Converters
{
    public class PurchaseConverter
    {
        public PurchaseConverter() { }

        public DTOPurchase TODTOPURCHASE(Purchase p)
        {
            return new DTOPurchase
            {
                CustomerName = p.Customer.Name,
                Date=p.Date,
                TotalAmount = p.TotalAmount,
            };
        }



        public Purchase TOPURCHASE(DTOPurchase p)
        {
            return new Purchase
            {
                Date = p.Date,
                TotalAmount = p.TotalAmount,
            };
        }




    }

}

