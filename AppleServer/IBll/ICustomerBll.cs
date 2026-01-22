using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IBll
{
    public interface ICustomerBll
    {
        Task<DTOCustomer> AddCustomer(DTOCustomer c);
        public Task<DTOCustomer> CheckIfExist(string email);

    }
}
