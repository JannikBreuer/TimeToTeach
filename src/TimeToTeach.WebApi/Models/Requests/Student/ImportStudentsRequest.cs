namespace TimeToTeach.WebApi.Models.Requests.Student
{
    public record ImportStudentsRequest(CreateOrUpdateStudentRequest[] Students, List<string> ClassNames);
}
