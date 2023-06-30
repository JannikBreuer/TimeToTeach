using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Entities;

public abstract class BaseEntity : IBaseEntity
{
    protected BaseEntity()
    {
        this.CreatedAt = DateTime.UtcNow;
    }

    // Todo: Using Ids as primary keys is not the best use case. Changing this to a numbered index is not the best use case either --> Find a good solution.
    public Guid Id { get; set; }

    public DateTime CreatedAt { get; set; }
}
