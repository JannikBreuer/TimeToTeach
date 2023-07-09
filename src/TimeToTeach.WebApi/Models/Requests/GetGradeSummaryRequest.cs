namespace TimeToTeach.WebApi.Models.Requests;

public record GetGradeSummaryRequest(DateOnly From, DateOnly To);
