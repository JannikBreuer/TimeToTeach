using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data;

public class TimeToTeachContext : DbContext
{
    public TimeToTeachContext(DbContextOptions<TimeToTeachContext> options)
        : base(options)
    {
    }

    public DbSet<IdentityUser> Users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(TimeToTeachContext).Assembly);
    }
}