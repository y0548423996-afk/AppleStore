using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using IBll;
namespace WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {

        //מניעת תלות
        //נגדיר משתנה מסוג הממשק
        IBll.IProductsBll p;
        //נאתחל אותו בבנאי שמקבל מופע שלו בהזרקה
        public ProductsController(IBll.IProductsBll p)
        {
            this.p = p;

        }
        [HttpGet]
         public async Task<List<DTO.DTOProducts>> SelectAll()
        {
            return await p.SelectAll();
        }

        [HttpGet("{Category}")]
        public async Task<List<DTO.DTOProducts>> GetByCategory(string Category)
        {
            return await p.GetByCategory(Category);
        }

        [HttpGet("ByPrice/{Price}")]

        public async Task<List<DTO.DTOProducts>> GetByPrice(int Price)
        {
            return await p.GetByPrice(Price);
        }
    }
}
