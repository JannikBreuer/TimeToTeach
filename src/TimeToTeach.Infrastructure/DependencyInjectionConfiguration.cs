using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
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

        services = AddRepositories(services);

        services = AddServices(services);

        return services;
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

        services.AddScoped<ICourseGradeEntryRepository, CourseGradeEntryRepository>();

        services.AddScoped<ICourseRepository, CourseRepository>();

        services.AddScoped<ICourseScheduleRepository, CourseScheduleRepository>();

        services.AddScoped<ICourseScheduleEntryRepository, CourseScheduleEntryRepository>();
        
        return services;
    }

    private static IServiceCollection AddServices(IServiceCollection services)
    {
        services.AddScoped<IAuthenticationService, AuthenticationService>();

        services.AddScoped<ISchoolHourService, SchoolHourService>();

        services.AddScoped<ISubjectService, SubjectService>();

        services.AddScoped<ITeacherService, TeacherService>();

        services.AddScoped<IClassService, ClassService>();

        services.AddScoped<ICourseBookEntryService, CourseBookEntryService>();

        services.AddScoped<IStudentService, StudentService>();

        services.AddScoped<IGradeService, GradeService>();

        services.AddScoped<IGradeWeightService, GradeWeightService>();
        
        services.AddScoped<ICourseGradeEntryService, CourseGradeEntryService>();

        services.AddScoped<ICourseService, CourseService>();

        services.AddScoped<ICourseScheduleService, CourseScheduleService>();
        
        return services;
    }
}