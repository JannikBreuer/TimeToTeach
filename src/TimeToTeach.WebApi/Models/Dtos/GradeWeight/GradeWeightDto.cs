using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.GradeWeight;

public record GradeWeightDto([Required] GradeWeightType Type, [Required] double Percent);
