using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class DTOProductAndCustomer
    {
        //public DTOProductAndCustomer request { get; set; }
        public DTOCustomer Customer { get; set; }
        public List<DTOProducts> Products { get; set; }


    }
}
