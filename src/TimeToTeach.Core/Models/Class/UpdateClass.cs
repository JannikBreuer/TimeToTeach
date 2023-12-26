namespace TimeToTeach.Core.Models.Class;

public record  UpdateClass(string NewName, string Name, IList<int> StudentIds, int TeacherId, IList<GradeWeightModel> GradeWeights);
