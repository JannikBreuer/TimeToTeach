using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class HomeworkFileConfiguration: IEntityTypeConfiguration<HomeworkFile>
{

    public void Configure(EntityTypeBuilder<HomeworkFile> builder)
    {
        builder.Property(x => x.FileName).HasMaxLength(70);

        builder
            .HasOne(x => x.Homework)
            .WithMany(x => x.HomeworkFiles)
            .HasForeignKey(x => x.HomeworkId)
            .OnDelete(DeleteBehavior.SetNull);
    }
}
