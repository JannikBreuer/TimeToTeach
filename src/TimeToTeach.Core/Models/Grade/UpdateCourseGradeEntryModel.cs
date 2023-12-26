namespace TimeToTeach.Core.Models.Grade;

public record UpdateCourseGradeEntryModel(DateOnly CreatedAtFilterDate, int CourseGradeEntryId, string DisplayName);