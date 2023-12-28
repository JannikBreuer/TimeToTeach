using System.Text.Json;
using System.Text.Json.Serialization;
using Sqids;
using TimeToTeach.WebApi.Extensions;

namespace TimeToTeach.WebApi.Json;

public sealed class ShortIdJsonConverter : JsonConverter<int>
{
    public override int Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        if (reader.GetString() is not string encoded)
            throw new JsonException();

        return this.GetSqlIdsEncoder(options).Decode(encoded).FirstOrDefault();
    }

    public override void Write(Utf8JsonWriter writer, int value, JsonSerializerOptions options)
    {
        writer.WriteStringValue(this.GetSqlIdsEncoder(options).Encode(value));
    }
    
    private SqidsEncoder<int> GetSqlIdsEncoder(JsonSerializerOptions options)
    {
        return options.GetServiceProvider().GetRequiredService<SqidsEncoder<int>>();
    }
}