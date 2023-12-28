namespace TimeToTeach.Core.Models.Grade;

public record CreateOrUpdateGrade(int GradePoints, int RelatedPerformanceId, int RelatedStudentId, int TeacherId, string? Comment);
