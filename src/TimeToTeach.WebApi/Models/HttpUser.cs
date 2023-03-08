namespace TimeToTeach.WebApi.Models;

public class HttpUser
{
    public HttpUser(string email, string id)
    {
        this.Email = email;
        this.Id = new Guid(id);
    }

    public readonly string Email;

    public readonly Guid Id;
}
