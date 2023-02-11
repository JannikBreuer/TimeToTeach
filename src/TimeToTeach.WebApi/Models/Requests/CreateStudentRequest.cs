namespace TimeToTeach.WebApi.Models.Requests;

public class CreateStudentRequest
{
    public string Name { get; set; }

    public string ClassName { get; set; }

    public string SubjectName { get; set; }
}
