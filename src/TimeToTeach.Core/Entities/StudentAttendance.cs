namespace TimeToTeach.Core.Entities;

public class StudentAttendance : BaseEntity
{
    public Guid SchoolHourId { get; set; }

    public SchoolHour SchoolHour { get; set; } = null!;
    
    public bool IsPresent { get; set; } 
}
