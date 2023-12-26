namespace TimeToTeach.WebApi.Models.Requests.Course;

public record CreateCourseRequest(Guid ClassId, Guid SubjectId);
