using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class ClassBookEntryConfiguration: IEntityTypeConfiguration<ClassBookEntry>
{
    public void Configure(EntityTypeBuilder<ClassBookEntry> builder)
    {
        builder.Property(x => x.Date).IsRequired();
        builder.Property(x => x.Hour).IsRequired();
        builder.Property(x => x.Title).IsRequired();

        builder.HasIndex(x => new { x.CourseId, x.Date, x.Hour }).IsUnique();

        builder.HasOne(x => x.Course);
        
        builder.HasMany(x => x.NewHomeworks).WithOne(x => x.ClassBookEntry);

        builder.HasMany(x => x.UpcomingHomeworks).WithOne(x => x.ClassBookEntry);
    }
}
