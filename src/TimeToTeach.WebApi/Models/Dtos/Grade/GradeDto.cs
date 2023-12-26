namespace TimeToTeach.WebApi.Models.Dtos.Grade;

public record GradeDto(int Id, int GradePoints, string Comment, DateTime CreatedAt, int RelatedStudentId, int RelatedCourseGradeEntryId);