namespace TimeToTeach.Core.Interfaces;

public interface IBaseEntity
{
    int Id { get; set; }

    DateTime CreatedAt { get; }
}
