namespace TimeToTeach.Core.Models;

public record UpdateCourseGradeEntryModel(DateOnly CreateAtFilterDate, Guid CourseGradeEntryId, string DisplayName);