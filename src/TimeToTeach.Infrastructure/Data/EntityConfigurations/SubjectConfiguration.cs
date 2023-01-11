using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class SubjectConfiguration: IEntityTypeConfiguration<Subject>
{
    public void Configure(EntityTypeBuilder<Subject> builder)
    {
        builder.Property(x => x.Name).IsRequired()
            .HasMaxLength(50);

        builder.HasMany(x => x.Classes).WithOne(x => x.Subject).OnDelete(DeleteBehavior.Restrict);
    }
}