using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Infrastructure.Data.EntityConfigurations;

public class IdentityUserConfiguration : IEntityTypeConfiguration<IdentityUser>
{
    public void Configure(EntityTypeBuilder<IdentityUser> builder)
    {
        builder.HasIndex(g => g.Id).IsUnique();

        builder.Property(x => x.Email).IsRequired().HasMaxLength(80);

        builder.Property(x => x.PasswordHash).IsRequired();

        builder.Property(x => x.PasswordSalt).IsRequired();

        builder.HasOne(x => x.UserProfile).WithOne(x => x.IdentityUser).HasForeignKey<IdentityUser>(t => t.Email);
    }
}