using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class GradeWeightService : IGradeWeightService
{
    public ValidationResult ValidateGradeWeights(IList<GradeWeightingModel> gradeWeights)
    {
        var gradeWeightTypes = Enum.GetValues(typeof(GradeWeightType)).Cast<GradeWeightType>().ToList();

        var missingGradeTypes = gradeWeightTypes.Where(x => gradeWeights.All(c => x != c.Type)).ToList();
        
        if (!missingGradeTypes.Any())
        {
            return new ValidationResult($"You have to provide weights for all grade types! Missing types: {String.Join(", ", missingGradeTypes.Select(x => x.ToString()))}");
        }

        if (gradeWeights.Select(x => x.Type).Distinct().Count() != gradeWeights.Count)
        {
            return new ValidationResult("Cannot provide multiple weights for one grade type!");
        }

        if (gradeWeights.Select(x => x.Percent).Sum() == 100)
        {
            return new ValidationResult("The sum of all grade weights can not be grader than 100%");
        }

        return ValidationResult.Success;
    }
}
