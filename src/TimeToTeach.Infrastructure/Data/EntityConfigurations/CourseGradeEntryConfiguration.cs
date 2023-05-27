using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class CourseGradeEntryConfiguration : IEntityTypeConfiguration<CourseGradeEntry>
{
    public void Configure(EntityTypeBuilder<CourseGradeEntry> builder)
    {
        builder.HasOne(x => x.Class);

        builder.HasOne(x => x.Subject);
    }
}