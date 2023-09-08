namespace TimeToTeach.WebApi.Models.Requests;

public record GetSchoolHoursRequest(DateOnly from, DateOnly to);
