using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class GradeWeight : BaseEntity
{
    public GradeWeightType Type { get; set; }
    
    public double Percent { get; set; }
    
    public Class Class { get; set; } = null!;
    
    public Guid ClassId { get; set; }
}
