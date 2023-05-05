using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class GradeWeightingService : IGradeWeightingService
{
    public ValidationResult ValidateGradeWeightings(IList<GradeWeightingModel> gradeWeightings)
    {
        var gradeWeightTypes = Enum.GetValues(typeof(GradeWeightingType)).Cast<GradeWeightingType>().ToList();

        var missingGradeTypes = gradeWeightTypes.Where(x => gradeWeightings.All(c => x != c.Type)).ToList();
        
        if (!missingGradeTypes.Any())
        {
            return new ValidationResult($"You have to provide weightings for all grade types! Missing grade types: {String.Join(", ", missingGradeTypes.Select(x => x.ToString()))}");
        }

        if (gradeWeightings.Select(x => x.Type).Distinct().Count() != gradeWeightings.Count)
        {
            return new ValidationResult("Cannot provide multiple weightings for one type!");
        }

        if (gradeWeightings.Select(x => x.Percent).Sum() == 100)
        {
            return new ValidationResult("The sum of all grade weightings can not be grader than 100%");
        }

        return ValidationResult.Success;
    }
}
