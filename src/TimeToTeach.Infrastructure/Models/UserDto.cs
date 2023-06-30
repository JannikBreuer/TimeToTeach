using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.Infrastructure.Models;

public record UserDto([Required] string Email, [Required] string Password);
