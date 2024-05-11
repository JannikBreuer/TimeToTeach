using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.ModelBinder;
using Microsoft.AspNetCore.Mvc;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class DueHomeworkDto
{
    public string Title { get; set; } = null!;
    
    [Required]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    [ModelBinder(typeof(ShortIdModelBinder))]
    public int HomeworkId { get; set; }

    public List<StudentHomeworkDto> StudentHomeworks { get; set; } = [];
    
    public List<HomeworkFileDto> Files { get; set; } = [];
}
