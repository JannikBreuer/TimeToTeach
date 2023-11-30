using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class CourseBookEntryConfiguration: IEntityTypeConfiguration<CourseBookEntry>
{
    public void Configure(EntityTypeBuilder<CourseBookEntry> builder)
    {
        builder.Property(x => x.Date).IsRequired();
        builder.Property(x => x.Hour).IsRequired();
        builder.Property(x => x.Title).IsRequired();

        builder.HasIndex(x => new { x.CourseId, x.Date, x.Hour }).IsUnique();

        builder.HasOne(x => x.Course);
        
        builder.HasMany(x => x.PlannedHomeworks).WithOne(x => x.CourseBookEntry);
    }
}
