namespace TimeToTeach.Infrastructure.Extensions.Configuration;

public class ConfigurationSectionNotFoundException : Exception
{
    public ConfigurationSectionNotFoundException(string key)
        : base($"Failed to retrieve the configuration value (ConfigurationKey: {key})")
    {
    }
}
