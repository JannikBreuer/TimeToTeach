using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class StudentConfiguration : IEntityTypeConfiguration<Student>
{
    public void Configure(EntityTypeBuilder<Student> builder)
    {
        builder.Property(x => x.Name).IsRequired()
            .HasMaxLength(50);

        builder.HasMany(x => x.Grades).WithOne(x => x.Student).OnDelete(DeleteBehavior.Restrict);
    }
}
