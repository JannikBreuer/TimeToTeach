namespace TimeToTeach.Core.Models;

public record CreateStudent(string FirstName, string LastName, Guid TeacherId, List<string> ClassNames);