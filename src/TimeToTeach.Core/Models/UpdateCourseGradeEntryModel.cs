namespace TimeToTeach.Core.Models;

public record UpdateCourseGradeEntryModel(DateOnly CreatedAtFilterDate, Guid CourseGradeEntryId, string DisplayName);