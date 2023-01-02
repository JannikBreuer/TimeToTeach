using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data;

public class TimeToTeachContext : DbContext
{
    public TimeToTeachContext(DbContextOptions<TimeToTeachContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<TestEntity> TestEntities { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
    }
}


public class TestEntity
{
    public string Name { get; set; }
}
