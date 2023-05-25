using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class GradeWeightConfiguration : IEntityTypeConfiguration<GradeWeight>
{

    public void Configure(EntityTypeBuilder<GradeWeight> builder)
    {
        builder.HasIndex(x => new { x.ClassId, x.Type }).IsUnique();
        
        builder.Property(g => g.Type).HasConversion(new EnumToStringConverter<GradeWeightType>());
    }
}
