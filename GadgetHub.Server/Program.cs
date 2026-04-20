using GadgetHub.Server.Data;
using GadgetHub.Server.Profiles;
using GadgetHub.Server.Repository;
using GadgetHub.Server.Service;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());

// Register repositories
builder.Services.AddScoped<QuotationRequestRepo>();
builder.Services.AddScoped<ProductRequestInfoRepo>();
builder.Services.AddScoped<QuotationResponseRepo>();
builder.Services.AddScoped<ProductQuoteInfoRepo>();
builder.Services.AddScoped<FinalQuotationRepo>();
builder.Services.AddScoped<CustomerRepo>();
builder.Services.AddScoped<ProductRepo>();
builder.Services.AddScoped<ProductMappingRepo>();

//register services
builder.Services.AddScoped<FinalQuotationService>();

// Add services to the container.
builder.Services.AddScoped<DistributorDispatchService>();
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(options =>
options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddHttpClient();

// Allow CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("https://localhost:53532") // Replace with your React port
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});


var app = builder.Build();

app.UseCors("AllowReactApp");


app.UseDefaultFiles();
app.UseStaticFiles();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
