using IBll;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.CompilerServices;
using DTO;
//using Microsoft.AspNetCore.Mvc;


namespace WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        

        IBll.ICustomerBll c;
        //נאתחל אותו בבנאי שמקבל מופע שלו בהזרקה
        //FromBody זה הופך את הJSON
        public CustomerController(ICustomerBll c)
        {
            //c = c;
            this.c = c;
        }
        [HttpPost]

        public async Task<IActionResult> AddCustomer([FromBody] DTOCustomer Dc)
        {
            // אפשר להחזיר את זה אם רוצים אימות
            //if (!ModelState.IsValid)
            //    return BadRequest(ModelState);
            var result = await c.AddCustomer(Dc);
            return Ok(result);

        }

        [HttpPost("{email}")]
        public async Task<IActionResult> CheckIfExist(string email)
        {
            var existingCustomer = await c.CheckIfExist(email);
            return Ok(existingCustomer); // יחזיר את הלקוח או null
        }


        //מקבל מאנגולר וממיר לגסוןFromBody 



    }
}
