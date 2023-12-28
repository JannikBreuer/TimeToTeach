using System.Text.Json;

namespace TimeToTeach.WebApi.Extensions;

public static class JsonSerializerOptionsExtensions
{
    public static IServiceProvider GetServiceProvider(this JsonSerializerOptions options)
    {
        return options.Converters.OfType<IServiceProvider>().FirstOrDefault()
               ?? throw new InvalidOperationException("ServiceProvider not found");
    }
}