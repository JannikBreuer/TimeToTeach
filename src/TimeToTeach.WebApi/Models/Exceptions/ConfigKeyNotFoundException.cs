namespace TimeToTeach.WebApi.Models.Exceptions;

public class ConfigKeyNotFoundException : Exception
{
    public ConfigKeyNotFoundException(string configKey)
        : base(message: $"Couldn't find the config key '{configKey}'.")
    {
    }
}
