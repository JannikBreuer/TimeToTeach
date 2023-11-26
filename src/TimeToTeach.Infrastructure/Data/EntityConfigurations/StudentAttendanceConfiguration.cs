using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class StudentAttendanceConfiguration : IEntityTypeConfiguration<StudentAttendance>
{

    public void Configure(EntityTypeBuilder<StudentAttendance> builder)
    {
        builder.HasKey(x => new { x.StudentId, x.SchoolHourId });

        builder.HasOne<Student>(x => x.Student).WithMany(x => x.StudentAttendances);

        builder.HasOne<ClassBookEntry>(x => x.ClassBookEntry).WithMany(x => x.StudentAttendances);
    }
}
