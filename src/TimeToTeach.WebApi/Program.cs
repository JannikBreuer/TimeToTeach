using System.Net;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.Net.Http.Headers;
using TimeToTeach.Infrastructure;
using TimeToTeach.WebApi.Models.Exceptions;
using Sqids;
using TimeToTeach.Infrastructure.Extensions.Configuration;
using TimeToTeach.Infrastructure.Storage;
using TimeToTeach.WebApi.Json;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "TimeToTeach",
        Version = "v1"
    });
});
builder.Services.AddAutoMapper(typeof(Program).Assembly);

var shortIdsEncoder = new SqidsEncoder<int>(new()
{
    MinLength = 8
});

builder.Services.AddHttpContextAccessor();

builder.Services.ConfigureOptions<ConfigureJsonOptions>();

builder.Services.AddSingleton(shortIdsEncoder);

builder.Services.AddSpaStaticFiles(
    config =>
    {
        config.RootPath = "webapp";
    });

var connectionString = builder.Configuration.GetConnectionString("Database") ?? throw new ConfigKeyNotFoundException("ConnectionStrings.Database");

builder.Services.AddInfrastructureServices(connectionString, builder.Configuration.GetRequiredSection<StorageConfiguration>("Storage"));

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.ExpireTimeSpan = TimeSpan.FromHours(20);
        options.SlidingExpiration = true;
        options.Cookie.SameSite = Microsoft.AspNetCore.Http.SameSiteMode.None;
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;

        options.Events.OnRedirectToAccessDenied =
            options.Events.OnRedirectToLogin = c =>
            {
                c.Response.StatusCode = StatusCodes.Status401Unauthorized;
                // Todo: Fix this one.
                return Task.FromResult<object>(null!);
            };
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

app.UseRouting();

app.UseAuthorization();

app.MapControllers();

// This line of code is required to trigger the routing middleware. If we didn't do this, then all requests would go against the spa
app.UseEndpoints(_ => { });

app.Map(
    "/api",
    appBuilder =>
    {
        appBuilder.Run(
            async context =>
            {
                context.Response.StatusCode = (int)HttpStatusCode.NotFound;
                await context.Response.CompleteAsync();
            });
    });

                                                                                                                                                                                                                                                                                                           app.UseStaticFiles();

// Serve SPA files excluding index.html
app.UseSpaStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx =>
    {
        var headers = ctx.Context.Response.GetTypedHeaders();
        headers.CacheControl = new CacheControlHeaderValue
        {
            // WebPack generates unique file names at every rebuild, so we can cache those files very aggressively
            MaxAge = TimeSpan.FromDays(12 * 30)
        };
    }
});

// Serves the index.html
app.UseSpa(
    spa =>
    {
        // Avoid caching the index.html since it would reference old javascript files and images after deployments
        spa.Options.DefaultPageStaticFileOptions = new StaticFileOptions
        {
            OnPrepareResponse = ctx =>
            {
                var headers = ctx.Context.Response.GetTypedHeaders();
                headers.CacheControl = new CacheControlHeaderValue
                {
                    NoCache = true,
                    NoStore = true,
                    MustRevalidate = true,
                    MaxAge = TimeSpan.Zero
                };
            }
        };

        if (app.Environment.IsDevelopment())
        {
            spa.UseProxyToSpaDevelopmentServer("http://localhost:3000");
        }
    });

app.Run();