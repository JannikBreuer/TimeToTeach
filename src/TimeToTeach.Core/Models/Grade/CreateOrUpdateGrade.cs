namespace TimeToTeach.Core.Models.Grade;

public record CreateOrUpdateGrade(int GradePoints, int RelatedCourseGradeEntryId, int RelatedStudentId, int TeacherId, string? Comment);
