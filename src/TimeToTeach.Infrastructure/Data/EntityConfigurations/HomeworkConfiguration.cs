using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class HomeworkConfiguration: IEntityTypeConfiguration<Homework>
{
    public void Configure(EntityTypeBuilder<Homework> builder)
    {
        builder.Property(x => x.Title).IsRequired();

        builder.HasOne(x => x.SchoolHour);
        
        // Todo: Finish this one
    }
}
