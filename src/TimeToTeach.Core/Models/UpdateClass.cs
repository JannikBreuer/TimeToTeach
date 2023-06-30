namespace TimeToTeach.Core.Models;

public record  UpdateClass(string NewName, string Name, IList<Guid> StudentIds, Guid TeacherId, IList<GradeWeightModel> GradeWeights);
