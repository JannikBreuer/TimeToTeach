using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.ModelBinder;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class HomeworkFileDto
{
    [Required]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    [ModelBinder(typeof(ShortIdModelBinder))]
    public int Id { get; set; }

    public string FileUrl { get; set; } = null!;

    public string FileName { get; set; } = null!;
}
