using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class CourseGradeEntryConfiguration : IEntityTypeConfiguration<CourseGradeEntry>
{
    public void Configure(EntityTypeBuilder<CourseGradeEntry> builder)
    {
        builder.HasOne(x => x.Class);

        builder.HasOne(x => x.Subject);
        
        builder.Property(g => g.Type).HasConversion(new EnumToStringConverter<GradeType>());
    }
}