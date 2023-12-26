namespace TimeToTeach.Core.Models.Student;

public record UpdateStudent(string FirstName, string LastName, List<string> ClassNames, int StudentId, int TeacherId);
