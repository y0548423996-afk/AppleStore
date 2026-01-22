namespace DTO
{
    public class DTOProducts
    {

        //public int ProductId { get; set; }

        public string CategoryName { get; set; }

        public string Model { get; set; } = null!;

        public decimal Price { get; set; }
        public List<DTOProductColor> AvailableColors { get; set; }

        public string? Description { get; set; }

        public string? ImageUrl { get; set; }

       public string? ColorName { get; set; }    

    }
}
