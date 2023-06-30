namespace TimeToTeach.WebApi.Models.Dtos.Grade;

public record GradeDto(Guid Id, int GradePoints, string Comment, DateTime CreatedAt, Guid RelatedStudentId, Guid RelatedCourseGradeEntryId);