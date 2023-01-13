namespace TimeToTeach.WebApi.Models;

public class SubjectDto
{
    public string Name { get; set; }

    public DateTime CreatedAt { get; set; }

    public List<ClassOverviewDto> Classes { get; set; }
}
