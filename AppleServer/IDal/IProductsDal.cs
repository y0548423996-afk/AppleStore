using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DTO;
namespace IDal
{
    public interface IProductsDal
    {
        public Task<List<DTOProducts>> SelectAll();
        public  Task<List<DTO.DTOProducts>> GetByCategory(string Category);
        public  Task<List<DTO.DTOProducts>> GetByPrice(int Price);
       
    }
}




