using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class CourseScheduleEntryConfiguration : IEntityTypeConfiguration<CourseScheduleEntry>
{
    public void Configure(EntityTypeBuilder<CourseScheduleEntry> builder)
    {
        builder.HasOne(x => x.CourseSchedule).WithMany(x => x.CourseScheduleEntries);
        
        builder.Property(c => c.DayOfWeek).HasConversion(new EnumToStringConverter<DayOfWeek>());
    }
}
