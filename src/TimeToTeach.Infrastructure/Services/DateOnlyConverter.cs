using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace TimeToTeach.Infrastructure.Services;

public class DateOnlyConverter : ValueConverter<DateOnly, DateTime>
{
    public DateOnlyConverter()
        : base(
            dateOnly => dateOnly.ToDateTime(TimeOnly.MinValue),
            dateOnly => DateOnly.FromDateTime(dateOnly))
    {
    }
}
