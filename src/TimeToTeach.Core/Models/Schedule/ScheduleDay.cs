using System.Text.Json.Serialization;

namespace TimeToTeach.Core.Models;

public record ScheduleDay(int[] Hours, DayOfWeek DayOfWeek, int? Cycle);

