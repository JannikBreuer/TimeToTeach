namespace TimeToTeach.Core.Models.ClassBook;

/// <summary>
/// Homework which should be done in the current class book entry
/// </summary>
public class DueHomework(string Title, List<StudentHomeworkModel> StudentHomeworks);