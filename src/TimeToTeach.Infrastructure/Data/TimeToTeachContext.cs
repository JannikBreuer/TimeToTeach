using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Infrastructure.Services;

namespace TimeToTeach.Infrastructure.Data;

public sealed class TimeToTeachContext : DbContext
{
    public TimeToTeachContext(DbContextOptions<TimeToTeachContext> options)
        : base(options)
    {
        this.ChangeTracker.LazyLoadingEnabled = false;
    }
    
    protected override void ConfigureConventions(ModelConfigurationBuilder builder)
    {
        builder.Properties<DateOnly>()
            .HaveConversion<DateOnlyConverter>()
            .HaveColumnType("date");
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(TimeToTeachContext).Assembly);
    }
    
    public override int SaveChanges()
    {
        this.AddTimestamps();
        return base.SaveChanges();
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        this.AddTimestamps();
        return await base.SaveChangesAsync(cancellationToken);
    }
 
    private void AddTimestamps()
    {
        var entities = ChangeTracker.Entries()
            .Where(x => x.Entity is BaseEntity && (x.State == EntityState.Added || x.State == EntityState.Modified));

        foreach (var entity in entities)
        {
            var now = DateTime.UtcNow; // current datetime

            if (entity.State == EntityState.Added)
            {
                ((BaseEntity)entity.Entity).CreatedAt = now;
            }
        }
    }
}