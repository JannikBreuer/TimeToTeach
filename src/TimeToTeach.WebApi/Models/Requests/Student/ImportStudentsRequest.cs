namespace TimeToTeach.WebApi.Models.Requests.Student
{
    public record ImportStudentsRequest(CreateOrUpdateStudentRequest[] NewStudents, List<string> ClassNames);
}
