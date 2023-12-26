namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record GetGradeSummaryRequest(DateOnly From, DateOnly To);
