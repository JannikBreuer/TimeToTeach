namespace TimeToTeach.WebApi.Models.Requests;

public record CreateMultipleCoursesForOneSubjectRequest(Guid SubjectId, List<Guid> ClassIds);