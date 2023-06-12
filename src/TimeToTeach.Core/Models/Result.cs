namespace TimeToTeach.Core.Models;

public class Result<T>
{
    public Result()
    {
    }
    
    public Result(T value)
    {
        this.Value = value;
    }

    public Result(T value, string successMessage)
    {
        this.Value = value;
        this.SuccessMessage = successMessage;
    }

    public Result(ResultStatus resultStatus, string errorMessage)
    {
        this.ErrorMessage = errorMessage;
        this.Status = resultStatus;
    }

    public T? Value { get; set; }

    public string? SuccessMessage { get; init; }

    public string? ErrorMessage { get; init; }
    public ResultStatus Status { get; init; }

    public bool IsSuccess => Status == ResultStatus.Ok;

    public Result<TDestination> Map<TDestination>(Func<T, TDestination> func)
    {
        return this.IsSuccess
            ? new Result<TDestination>(func(this.Value!), this.SuccessMessage!)
            : new Result<TDestination>(this.Status, this.ErrorMessage!);
    }
}

public enum ResultStatus
{
    Ok,
    Forbidden,
    Unauthorized,
    Invalid,
    NotFound,
    Conflict,
}
