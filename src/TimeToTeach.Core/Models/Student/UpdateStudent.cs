namespace TimeToTeach.Core.Models;

public record UpdateStudent(string FirstName, string LastName, List<string> ClassNames, Guid StudentId, Guid TeacherId);
