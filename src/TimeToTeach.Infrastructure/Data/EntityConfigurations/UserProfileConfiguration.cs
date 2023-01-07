using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class UserProfileConfiguration : IEntityTypeConfiguration<UserProfile>
{
    public void Configure(EntityTypeBuilder<UserProfile> builder)
    {
        builder.HasIndex(g => g.Id).IsUnique();

        builder.Property(x => x.Email).IsRequired().HasMaxLength(80);
        
        builder.HasOne(x => x.IdentityUser).WithOne(x => x.UserProfile).HasForeignKey<UserProfile>(t => t.Email);
    }
}
