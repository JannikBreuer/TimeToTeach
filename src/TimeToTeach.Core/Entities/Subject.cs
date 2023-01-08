namespace TimeToTeach.Core.Entities;

public class Subject : BaseEntity
{
    public string Name { get; set; }

    public Guid UserProfileId { get; set; }
    
    public IList<Class> Classes { get; set; }
}
