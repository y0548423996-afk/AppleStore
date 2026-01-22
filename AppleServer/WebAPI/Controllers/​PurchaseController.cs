using DTO;
using Microsoft.AspNetCore.Mvc;

namespace WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchaseController : ControllerBase
    {
        private readonly IBll.IPurchaseBll _purchase;

        public PurchaseController(IBll.IPurchaseBll purchase)
        {
            _purchase = purchase;
        }

        [HttpPost]
        public async Task<IActionResult> AddPurchase([FromBody] DTOProductAndCustomer request)
        {
            var result = await _purchase.AddPurchase(request.Customer, request.Products);
            return Ok(result);
        }
        

    }
}


