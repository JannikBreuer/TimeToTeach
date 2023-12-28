using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Authentication.Cookies;
using TimeToTeach.Infrastructure;
using TimeToTeach.WebApi.Models.Exceptions;
using Sqids;
using TimeToTeach.WebApi.Json;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddAutoMapper(typeof(Program).Assembly);

var shortIdsEncoder = new SqidsEncoder<int>(new()
{
    MinLength = 8
});

builder.Services.AddHttpContextAccessor();

builder.Services.ConfigureOptions<ConfigureJsonOptions>();

builder.Services.AddSingleton(shortIdsEncoder);

var connectionString = builder.Configuration.GetConnectionString("TimeToLearn");

if (connectionString == null)
{
    throw new ConfigKeyNotFoundException("ConnectionStrings.TimeToLearn");
}

builder.Services.AddInfrastructureServices(connectionString);

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.ExpireTimeSpan = TimeSpan.FromHours(20);
        options.SlidingExpiration = true;
        options.Cookie.SameSite = SameSiteMode.None;

        options.Events.OnRedirectToAccessDenied =
            options.Events.OnRedirectToLogin = c =>
            {
                c.Response.StatusCode = StatusCodes.Status401Unauthorized;
                // Todo: Fix this one.
                return Task.FromResult<object>(null!);
            };
    });

builder.Services.AddCors(o => o.AddPolicy("fe", pb => pb.WithOrigins("http://localhost:3000").AllowCredentials().AllowAnyMethod().AllowAnyHeader()));

var app = builder.Build();

app.UseCors("fe");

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
