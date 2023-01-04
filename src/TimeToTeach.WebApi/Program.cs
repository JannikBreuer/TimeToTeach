using Microsoft.AspNetCore.Authentication.Cookies;
using TimeToTeach.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var tokenKey = builder.Configuration.GetValue<string>("TokenKey");

if (string.IsNullOrEmpty(tokenKey))
{
    throw new Exception("The configuration value 'TokenKey' must exist and can't be null!");
}

builder.Services.AddInfrastructureServices(builder.Configuration.GetConnectionString("TimeToLearn"));

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.ExpireTimeSpan = TimeSpan.FromHours(20);
        options.SlidingExpiration = true;
    });

    var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
