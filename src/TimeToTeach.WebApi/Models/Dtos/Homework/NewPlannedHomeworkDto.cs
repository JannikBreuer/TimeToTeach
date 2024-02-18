using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class NewPlannedHomeworkDto
{
    [Required]
    public string Title { get; set; } = null!;
    
    [Required]
    public DateOnly PlannedDate { get; set; } 
    
    [Required]
    public int PlannedHour { get; set; }

    public List<IFormFile> NewFiles { get; set; } = [];
}