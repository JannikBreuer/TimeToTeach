namespace TimeToTeach.Core.Services;

public class Result : Result<Result>
{
    public Result() : base() { }

    public static Result Success()
    {
        return new Result();
    }

    public static Result SuccessWithMessage(string successMessage)
    {
        return new Result { SuccessMessage = successMessage };
    }

    public static Result Invalid(string message)
    {
        return new Result { ErrorMessage = message, Status = ResultStatus.Invalid };
    }

    public static Result Conflict(string message)
    {
        return new Result { ErrorMessage = message, Status = ResultStatus.Conflict };
    }

    public static Result NotFound(string message)
    {
        return new Result { ErrorMessage = message, Status = ResultStatus.NotFound };
    }
}
