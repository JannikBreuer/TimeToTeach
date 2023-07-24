namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseRequest(Guid ClassId, Guid SubjectId);
