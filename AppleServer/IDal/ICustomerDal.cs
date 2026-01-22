using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IDal
{
    public interface ICustomerDal
    {

        public Task<DTOCustomer> AddCustomer(DTOCustomer c);
        public Task<DTOCustomer> CheckIfExist(string email);

    }
}
