using DTO;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace IBll
{
    public interface IProductsBll
    {

       public Task<List<DTOProducts>> SelectAll();
        public  Task<List<DTO.DTOProducts>>GetByCategory(string Category);
        public  Task<List<DTO.DTOProducts>> GetByPrice(int Price);
       
    }
}




