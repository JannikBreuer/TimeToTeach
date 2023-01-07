using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Infrastructure.Data;
using TimeToTeach.Infrastructure.Data.Repositories;
using TimeToTeach.Infrastructure.Interfaces.Services;
using TimeToTeach.Infrastructure.Services;

namespace TimeToTeach.Infrastructure;

public static class DependencyInjectionConfiguration
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, string connectionString)
    {
        services.AddDbContext<TimeToTeachContext>(options =>
        {
            options.UseSqlServer(connectionString,
                b => b.MigrationsAssembly("TimeToTeach.Migrations"));
        });

        services.AddScoped<IUnitOfWork, UnitOfWork>();

        services.AddScoped<IIdentityUserRepository, IdentityUserRepository>();

        services.AddScoped<IAuthenticationService, AuthenticationService>();

        return services;
    }
}
