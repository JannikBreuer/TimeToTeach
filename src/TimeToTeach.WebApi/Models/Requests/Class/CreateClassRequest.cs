using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Requests.Class;

public class CreateClassRequest(
    string name,
    IList<string> subjectNames,
    IList<GradeWeightDto> gradeWeights,
    IList<int> studentIds)
{
    [Required] 
    public string Name { get; } = name;
    
    [Required]
    public IList<string> SubjectNames { get; } = subjectNames;
    
    [Required]
    public IList<GradeWeightDto> GradeWeights { get; } = gradeWeights;
    
    [JsonConverter(typeof(ShortIdListJsonConverter))]
    public IList<int> StudentIds { get; } = studentIds;
}
