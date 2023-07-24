using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class TeacherConfiguration : IEntityTypeConfiguration<Teacher>
{
    public void Configure(EntityTypeBuilder<Teacher> builder)
    {
        builder.HasIndex(g => g.Email).IsUnique();

        builder.Property(x => x.Email).IsRequired().HasMaxLength(80);

        builder.HasMany(x => x.Students).WithOne(x => x.Teacher).OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(x => x.Subjects).WithOne(x => x.Teacher).OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(x => x.Courses).WithOne(x => x.Teacher).OnDelete(DeleteBehavior.Restrict);
    }
}
