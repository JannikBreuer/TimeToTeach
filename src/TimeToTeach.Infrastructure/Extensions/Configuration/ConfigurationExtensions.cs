using Microsoft.Extensions.Configuration;

namespace TimeToTeach.Infrastructure.Extensions.Configuration;

public static class ConfigurationExtensions
{
    public static T GetRequiredSection<T>(this IConfiguration configuration, string key)
    {
        var section = configuration.GetRequiredSection(key).Get<T>();

        if (section is null)
        {
            throw new ConfigurationSectionNotFoundException(key);
        }

        return section;
    }
}
