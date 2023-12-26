namespace TimeToTeach.Core.Models;

public record CreateStudent(string FirstName, string LastName, int TeacherId, List<string> ClassNames);