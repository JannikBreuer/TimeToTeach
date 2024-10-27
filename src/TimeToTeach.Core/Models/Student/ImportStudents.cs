
namespace TimeToTeach.Core.Models.Student
{
    public record ImportStudents(List<string> ClassNames, List<StudentModel> Students, int TeacherId);
}
