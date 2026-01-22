using Bll;
using Dal;
using Dal.Converters;
using IBll;
using IDal;
using Microsoft.AspNetCore.DataProtection.Repositories;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
            builder =>
            {
                builder
                .AllowAnyOrigin()
                .AllowAnyMethod()
                .AllowAnyHeader();
            });
});

// ========== DbContext ==========
builder.Services.AddDbContext<Dal.models.AppleContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("HomeConnection")));

// ========== Converters ==========
builder.Services.AddScoped<Dal.Converters.ProductsConverters>();
builder.Services.AddScoped<Dal.Converters.ProductColorConverters>();
builder.Services.AddScoped<Dal.Converters.CustomerConverter>();
builder.Services.AddScoped<Dal.Converters.PurchaseConverter>();


// ========== DAL Layer ==========

builder.Services.AddScoped<IDal.ICustomerDal, Dal.CustomerDal>();
builder.Services.AddScoped<IDal.IProductsDal, Dal.ProductsDal>();
builder.Services.AddScoped<IDal.IPurchaseDal, Dal._PurchaseDal>();

// ========== BLL Layer ==========
builder.Services.AddScoped<IBll.ICustomerBll, Bll.CustomerBll>();
builder.Services.AddScoped<IBll.IProductsBll, Bll.ProductsBll>();
builder.Services.AddScoped<IBll.IPurchaseBll, Bll._PurchaseBll>();  




var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseStaticFiles(); // מאפשר הגשת קבצים סטטיים (כולל תמונות)

//קביעת פוליסת ההרשאות בה נרצה להשתמש
app.UseCors("AllowAll");
// בקובץ Program.cs, לפני app.UseAuthorization();

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();


