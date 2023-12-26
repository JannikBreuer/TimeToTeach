namespace TimeToTeach.Core.Models;

public record CreateOrUpdateGrade(int GradePoints, Guid RelatedCourseGradeEntryId, Guid RelatedStudentId, Guid TeacherId, string? Comment);
