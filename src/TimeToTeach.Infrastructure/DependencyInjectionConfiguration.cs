using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Interfaces.Storage;
using TimeToTeach.Core.Services;
using TimeToTeach.Infrastructure.Data;
using TimeToTeach.Infrastructure.Data.Repositories;
using TimeToTeach.Infrastructure.Interfaces.Services;
using TimeToTeach.Infrastructure.Services;
using TimeToTeach.Infrastructure.Storage;

namespace TimeToTeach.Infrastructure;

public static class DependencyInjectionConfiguration
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, string connectionString, StorageConfiguration storageConfiguration)
    {
        services.AddEntityFrameworkNpgsql().AddDbContext<TimeToTeachContext>(options =>
        {
            options.UseNpgsql(connectionString,
                b => b.MigrationsAssembly("TimeToTeach.Migrations"));
        });

        services.AddScoped<IUnitOfWork, UnitOfWork>();

        services = AddRepositories(services);

        services = AddServices(services);

        services = AddStorageService(services, storageConfiguration);

        return services;
    }

    private static IServiceCollection AddStorageService(IServiceCollection serviceCollection, StorageConfiguration storageConfiguration)
    {
        serviceCollection.AddSingleton(storageConfiguration);
        
        serviceCollection.AddScoped<IStorageService, BlobStorageService>();

        return serviceCollection;
    }
    
    private static IServiceCollection AddRepositories(IServiceCollection services)
    {
        services.AddScoped<IIdentityUserRepository, IdentityUserRepository>();

        services.AddScoped<IHomeworkRepository, HomeworkRepository>();

        services.AddScoped<ICourseBookEntryRepository, CourseBookEntryRepository>();

        services.AddScoped<ITeacherRepository, TeacherRepository>();

        services.AddScoped<IClassRepository, ClassRepository>();

        services.AddScoped<IGradeWeightRepository, GradeWeightRepository>();

        services.AddScoped<ISubjectRepository, SubjectRepository>();

        services.AddScoped<IGradeRepository, GradeRepository>();

        services.AddScoped<IStudentRepository, StudentRepository>();

        services.AddScoped<IPerformanceRepository, PerformanceRepository>();

        services.AddScoped<ICourseRepository, CourseRepository>();

        services.AddScoped<ICourseScheduleRepository, CourseScheduleRepository>();

        services.AddScoped<ICourseScheduleEntryRepository, CourseScheduleEntryRepository>();

        services.AddScoped<IStudentAttendanceRepository, StudentAttendanceRepository>();

        services.AddScoped<IStudentHomeworkRepository, StudentHomeworkRepository>();
        
        return services;
    }

    private static IServiceCollection AddServices(IServiceCollection services)
    {
        services.AddScoped<IAuthenticationService, AuthenticationService>();

        services.AddScoped<IHomeworkService, HomeworkService>();

        services.AddScoped<ISubjectService, SubjectService>();

        services.AddScoped<ITeacherService, TeacherService>();

        services.AddScoped<IClassService, ClassService>();

        services.AddScoped<ICourseBookEntryService, CourseBookEntryService>();

        services.AddScoped<IStudentService, StudentService>();

        services.AddScoped<IGradeService, GradeService>();

        services.AddScoped<IGradeWeightService, GradeWeightService>();
        
        services.AddScoped<IPerformanceService, PerformanceService>();

        services.AddScoped<ICourseService, CourseService>();

        services.AddScoped<ICourseScheduleService, CourseScheduleService>();
        
        return services;
    }
}