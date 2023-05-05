using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeWeightingService
{
    public ValidationResult ValidateGradeWeightings(IList<GradeWeightingModel> gradeWeightings);
}
