using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class DTOProductColor
    {
        public int ProductColorId { get; set; }

        public int ProductId { get; set; }

        public string ColorName { get; set; }

        public string Model { get; set; } = null!;

        public string ImageUrl { get; set; } = null!;

    }
}
