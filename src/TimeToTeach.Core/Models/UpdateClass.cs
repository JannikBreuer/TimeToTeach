namespace TimeToTeach.Core.Models;

public class UpdateClass
{
    public string NewName { get; set; }

    public IList<Guid> StudentIds { get; set; }

    public string Name { get; set; }

    public Guid TeacherId { get; set; }
    
    public IList<GradeWeightingModel> GradeWeightings { get; set; }
}
