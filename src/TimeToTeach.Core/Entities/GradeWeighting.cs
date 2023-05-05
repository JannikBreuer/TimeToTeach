using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class GradeWeighting : BaseEntity
{
    public GradeWeightingType Type { get; set; }
    
    public int Percent { get; set; }
    
    public Class Class { get; set; }
    
    public Guid ClassId { get; set; }
}
