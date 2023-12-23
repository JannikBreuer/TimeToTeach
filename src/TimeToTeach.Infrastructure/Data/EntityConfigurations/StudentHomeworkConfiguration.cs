using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class StudentHomeworkConfiguration  : IEntityTypeConfiguration<StudentHomework>
{
    public void Configure(EntityTypeBuilder<StudentHomework> builder)
    {
        builder.HasOne(s => s.Student)
            .WithMany(s => s.StudentHomeworks)
            .HasForeignKey(sh => sh.StudentId);

        builder.HasOne(s => s.Homework)
            .WithMany(h => h.StudentHomeworks)
            .HasForeignKey(sh => sh.HomeworkId);

        builder.Property(g => g.CompletionStatus).HasConversion(new EnumToStringConverter<HomeworkCompletionStatus>());
    }
}
