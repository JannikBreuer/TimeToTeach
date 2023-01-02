namespace TimeToTeach.Core.Interfaces;

public interface IBaseEntity
{
    Guid Id { get; set; }

    DateTime Created { get; set; }
}
