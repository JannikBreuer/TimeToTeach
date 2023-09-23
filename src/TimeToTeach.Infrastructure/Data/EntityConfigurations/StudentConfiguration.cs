using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class StudentConfiguration : IEntityTypeConfiguration<Student>
{
    public void Configure(EntityTypeBuilder<Student> builder)
    {
        builder.Property(x => x.FirstName).IsRequired()
            .HasMaxLength(25);

        builder.Property(x => x.LastName).IsRequired()
            .HasMaxLength(25);

        builder.HasMany(x => x.Grades)
            .WithOne(x => x.Student)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
