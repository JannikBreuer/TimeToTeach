using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Entities;

public abstract class BaseEntity : IBaseEntity
{
    public Guid Id { get; set; }

    public DateTime Created { get; set; }
}
