namespace TimeToTeach.WebApi.Models;

public class SubjectDto
{
    public string Name { get; set; }

    public DateTime DateCreated { get; set; }

    public List<ClassOverviewDto> Classes { get; set; }
}
