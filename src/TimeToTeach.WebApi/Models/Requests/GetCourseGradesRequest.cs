using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public record GetCourseGradesRequest(GradeType Type, DateOnly From, DateOnly To);
