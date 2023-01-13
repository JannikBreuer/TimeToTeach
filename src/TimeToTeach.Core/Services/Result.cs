namespace TimeToTeach.Core.Services;

public class Result<T>
{
    public Result() { }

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

    public T Value { get; init; }

    public string SuccessMessage { get; init; }

    public string ErrorMessage { get; init; }
    public ResultStatus Status { get; init; }

    public bool IsSuccess => Status == ResultStatus.Ok;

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
