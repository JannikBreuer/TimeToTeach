namespace TimeToTeach.WebApi.Models.Requests.Subject;

public record CreateMultipleCoursesForOneSubjectRequest(int SubjectId, List<int> ClassIds);