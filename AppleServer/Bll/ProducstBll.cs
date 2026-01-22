using DTO;
using IBll;


namespace Bll
{
    public class ProductsBll : IProductsBll
    {
        IDal.IProductsDal p;
        public ProductsBll(IDal.IProductsDal p)
        {
            this.p = p;
        }
        public async Task<List<DTO.DTOProducts>> SelectAll()
        {
            //אולי בעתיד יהיה כאן לוגיקה
            return await this.p.SelectAll();
        }
        public async Task<List<DTO.DTOProducts>> GetByCategory(string Category)
        {
            return await p.GetByCategory(Category);
        }

        public async Task<List<DTO.DTOProducts>> GetByPrice(int Price)
        {
            return await p.GetByPrice(Price);
        }

    }
}




