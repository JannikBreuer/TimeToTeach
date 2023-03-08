namespace TimeToTeach.WebApi.Models.Requests;

public class UpdateClassRequest
{
    public string NewName { get; set; }

    public IList<Guid> StudentIds { get; set; }
}
