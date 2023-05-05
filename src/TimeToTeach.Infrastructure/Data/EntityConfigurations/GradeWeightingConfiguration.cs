using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class GradeWeightingConfiguration : IEntityTypeConfiguration<GradeWeighting>
{

    public void Configure(EntityTypeBuilder<GradeWeighting> builder)
    {
        builder.HasIndex(x => new { x.ClassId, x.Type }).IsUnique();
        
        builder.Property(g => g.Type).HasConversion(new EnumToStringConverter<GradeWeightingType>());
    }
}
