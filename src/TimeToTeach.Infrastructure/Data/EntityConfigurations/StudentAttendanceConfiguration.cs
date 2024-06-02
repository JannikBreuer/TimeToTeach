using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class StudentAttendanceConfiguration : IEntityTypeConfiguration<StudentAttendance>
{

    public void Configure(EntityTypeBuilder<StudentAttendance> builder)
    {
        builder.HasKey(x => new { x.StudentId, SchoolHourId = x.CourseBookEntryId });

        builder.HasOne<Student>(x => x.Student).WithMany(x => x.StudentAttendances);

        builder.HasOne<CourseBookEntry>(x => x.CourseBookEntry).WithMany(x => x.StudentAttendances);
        
        builder.Property(g => g.Status).HasConversion(new EnumToStringConverter<StudentAttendanceStatus>());
    }
}
