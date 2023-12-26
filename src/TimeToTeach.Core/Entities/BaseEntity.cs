using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Entities;

public abstract class BaseEntity : IBaseEntity
{
    public int Id { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
