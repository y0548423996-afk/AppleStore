using Dal.models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dal.Converters
{
    public class CustomerConverter
    {
        public CustomerConverter() { }

        public DTOCustomer TODTOCOSTOMER(Customer c)
        {
            return new DTOCustomer
            {
                Name = c.Name,
                Phone = c.Phone,
                Email = c.Email,
                BirthDate = c.BirthDate
            };
        }

        public Customer TOCUSTOMER(DTOCustomer c)
        {
            return new Customer
            {
                Name = c.Name,
                Phone = c.Phone,
                Email = c.Email,
                BirthDate = c.BirthDate
            };

        }
    }
}
