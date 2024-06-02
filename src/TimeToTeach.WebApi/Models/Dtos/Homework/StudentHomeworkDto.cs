using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.ModelBinder;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class StudentHomeworkDto
{
    
    [Required]
    [ModelBinder(typeof(ShortIdModelBinder))]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }
    
    public HomeworkCompletionStatus CompletionStatus { get; set;  }
}