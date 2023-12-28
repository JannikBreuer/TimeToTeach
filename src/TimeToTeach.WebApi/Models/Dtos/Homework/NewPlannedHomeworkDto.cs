namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class NewPlannedHomeworkDto
{
    public string Title { get; set; } = null!;
    
    public DateOnly Date { get; set; } 
    
    public int Hour { get; set; } 
}