namespace TimeToTeach.Core.Models.Grade;

public record GradeSummary(int StudentId, int? AverageOralGradePoints, int? AverageWrittenGradePoints, int? AverageDeliveryGradePoints, int? EndGradePoints);
