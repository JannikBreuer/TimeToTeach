using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeWeightService
{
    public ValidationResult? ValidateGradeWeights(IList<GradeWeightModel> gradeWeights);
}
