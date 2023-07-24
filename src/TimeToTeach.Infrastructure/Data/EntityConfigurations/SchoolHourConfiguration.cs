using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;
using TimeToTeach.Infrastructure.Services;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class SchoolHourConfiguration: IEntityTypeConfiguration<SchoolHour>
{
    public void Configure(EntityTypeBuilder<SchoolHour> builder)
    {
        builder.Property(x => x.Date).IsRequired();
        builder.Property(x => x.Hour).IsRequired();
        builder.Property(x => x.Title).IsRequired();
        builder.Property(g => g.Date).HasConversion<DateOnlyConverter>();

        builder.HasIndex(x => new { x.CourseId, x.Date, x.Hour }).IsUnique();

        builder.HasOne(x => x.Course);
        
        builder.HasOne(x => x.Homework).WithOne(x => x.SchoolHour);

    }
}
