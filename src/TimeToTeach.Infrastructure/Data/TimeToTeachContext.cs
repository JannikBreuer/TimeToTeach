using Microsoft.EntityFrameworkCore;

namespace TimeToTeach.Infrastructure.Data;

public sealed class TimeToTeachContext : DbContext
{
    public TimeToTeachContext(DbContextOptions<TimeToTeachContext> options)
        : base(options)
    {
        this.ChangeTracker.LazyLoadingEnabled = false;
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(TimeToTeachContext).Assembly);
    }
}