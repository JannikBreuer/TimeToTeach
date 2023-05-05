using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class ClassConfiguration: IEntityTypeConfiguration<Class>
{
    public void Configure(EntityTypeBuilder<Class> builder)
    {
        builder.Property(x => x.Name).IsRequired();

        builder.HasMany(x => x.Grades).WithOne(x => x.Class).OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(x => x.GradeWeightings).WithOne(x => x.Class);
    }
}