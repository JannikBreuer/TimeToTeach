using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.IdentityModel.Tokens;
using Sqids;
using TimeToTeach.WebApi.Extensions;

namespace TimeToTeach.WebApi.Json;

public class ShortIdListJsonConverter:  JsonConverter<List<int>>
{
    public override List<int> Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var encoder = this.GetSqlIdsEncoder(options);
        
        List<int> items = new();
        
        if(reader.TokenType == JsonTokenType.StartArray)
        {
            while (reader.Read())
            {
                if (reader.TokenType == JsonTokenType.EndArray)
                {
                    break;
                }

                var item = reader.GetString();
                
                if (item is null)
                {
                    continue;
                }
                
                item = item.Trim();
                
                if (!string.IsNullOrWhiteSpace(item))
                {
                    items.Add(encoder.Decode(item).First());
                }
            }

            return items;
        }
        

        throw new JsonException();
    }

    public override void Write(Utf8JsonWriter writer, List<int> value, JsonSerializerOptions options)
    {
        var encoder = this.GetSqlIdsEncoder(options);
        
        var idList = value.Select(v => encoder.Encode(v)).ToList();
        JsonSerializer.Serialize(writer, idList, options);
    }
    
    private SqidsEncoder<int> GetSqlIdsEncoder(JsonSerializerOptions options)
    {
        return options.GetServiceProvider().GetRequiredService<SqidsEncoder<int>>();
    }
}