using System;
using System.Collections.Generic;

namespace Dal.models;

public partial class PurchaseDetail
{
    public int DetailId { get; set; }

    public int PurchaseId { get; set; }

    public int ProductId { get; set; }

    public int? Quantity { get; set; }

    public int? ColorId { get; set; }

    public virtual Color? Color { get; set; }

    public virtual Product Product { get; set; } = null!;

    public virtual Purchase Purchase { get; set; } = null!;
}
