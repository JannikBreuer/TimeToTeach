namespace TimeToTeach.WebApi.Models;


// The overview model just contains the general information without any connections to other models.
public class ClassOverviewDto
{
    public string Name { get; set; }

    public DateTime DateCreated { get; set; }
}
