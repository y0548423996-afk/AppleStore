using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class DTOPurchase
    {

        public string CustomerName { get; set; }

        public DateOnly? Date { get; set; }

        public decimal? TotalAmount { get; set; }
    }
}
