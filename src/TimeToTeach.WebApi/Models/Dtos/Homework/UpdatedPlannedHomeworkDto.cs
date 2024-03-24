using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.ModelBinder;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class UpdatedPlannedHomeworkDto
{
    [Required]
    [ModelBinder(typeof(ShortIdModelBinder))]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int HomeworkId { get; set; }

    [Required] 
    public string Title { get; set; } = null!;
    
    [Required] 
    public DateOnly PlannedDate { get; set; }
    
    [Required] 
    public int PlannedHour { get; set; }
    
    public List<HomeworkFileDto> Files { get; set; } = new();

    public List<IFormFile> NewFiles { get; set; } = new();
}