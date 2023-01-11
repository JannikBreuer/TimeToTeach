using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Entities;

public abstract class BaseEntity : IBaseEntity
{
    protected BaseEntity()
    {
        this.DateCreated = DateTime.UtcNow;
    }

    public Guid Id { get; set; }

    public DateTime DateCreated { get; }
}
