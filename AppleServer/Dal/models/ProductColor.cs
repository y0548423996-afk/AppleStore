using System;
using System.Collections.Generic;

namespace Dal.models;

public partial class ProductColor
{
    public int ProductColorId { get; set; }

    public int ProductId { get; set; }

    public int ColorId { get; set; }

    public string Model { get; set; } = null!;

    public string ImageUrl { get; set; } = null!;

    public virtual Color Color { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}
