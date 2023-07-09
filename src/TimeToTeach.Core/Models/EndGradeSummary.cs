namespace TimeToTeach.Core.Models;

public record EndGradeSummary
{
    // Todo: Maybe we could use a list here to make this solution a bit more generic. (List foreach GradeType)
    public int? AverageOralGradePoints { get; set; }
    
    public int? AverageWrittenGradePoints { get; set; }
    
    public int? AverageDeliveryGradePoints { get; set; }
    
    public int EndGradePoints { get; set; }
    
    public Guid StudentId { get; set; }
}
