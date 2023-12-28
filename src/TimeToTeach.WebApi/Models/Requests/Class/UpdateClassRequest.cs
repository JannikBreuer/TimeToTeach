using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Requests.Class;

public class UpdateClassRequest()
{
    [Required] 
    public string NewName { get; set; } = null!;

    
    [JsonConverter(typeof(ShortIdListJsonConverter))]
    public IList<int> StudentIds { get; set; } = new List<int>();

    [Required] 
    public IList<GradeWeightDto> GradeWeights { get; set; } = null!;
}
