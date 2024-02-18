using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.Core.Models.Student;
using TimeToTeach.WebApi.Json;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.WebApi.ModelBinder;

namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentAttendanceDto
{
    [Required]
    [ModelBinder(typeof(ShortIdModelBinder))]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }

    public StudentAttendanceStatus Status { get; set; }
}