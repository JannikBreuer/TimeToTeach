namespace TimeToTeach.WebApi.Models;

public class HttpUser
{
    public HttpUser(string email, int id)
    {
        this.Email = email;
        this.Id = id;
    }

    public readonly string Email;

    public readonly int Id;
}
