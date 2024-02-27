using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.WebApi.ModelBinder;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class UpdatedPlannedHomeworkDto
{
    [Required]
    [ModelBinder(typeof(ShortIdModelBinder))]
    public int HomeworkId { get; set; }

    [Required] 
    public string Title { get; set; } = null!;
    
    [Required] 
    public DateOnly PlannedDate { get; set; }
    
    [Required] 
    public int PlannedHour { get; set; }
    
    public List<HomeworkFileDto> HomeworkFiles { get; set; } = new();
    
    public List<IFormFile>? NewFiles { get; set; } 
}