namespace TimeToTeach.Core.Models;

public record GradeSummary(Guid StudentId, int? AverageOralGradePoints, int? AverageWrittenGradePoints, int? AverageDeliveryGradePoints, int? EndGradePoints);
