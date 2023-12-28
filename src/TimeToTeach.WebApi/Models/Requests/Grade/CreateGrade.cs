using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class CreateGrade
{
    [Required]
    public float GradeNumber { get; set; }

    [Required]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int RelatedStudentId { get; set; }

    [Required]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int GradeFieldId { get; set; }
}
