using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Entities;

public abstract class BaseEntity : IBaseEntity
{
    protected BaseEntity()
    {
        this.CreatedAt = DateTime.UtcNow;
    }

    public Guid Id { get; set; }

    public DateTime CreatedAt { get; }
}
