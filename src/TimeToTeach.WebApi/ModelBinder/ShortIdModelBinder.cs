using Microsoft.AspNetCore.Mvc.ModelBinding;
using Sqids;

namespace TimeToTeach.WebApi.ModelBinder;

public class ShortIdModelBinder(SqidsEncoder<int> idEncoder) : IModelBinder
{
    private readonly SqidsEncoder<int> idEncoder = idEncoder;

    public Task BindModelAsync(ModelBindingContext bindingContext)
    {
        ArgumentNullException.ThrowIfNull(bindingContext);

        var modelName = bindingContext.ModelName;

        var valueProviderResult = bindingContext.ValueProvider.GetValue(modelName);

        if (valueProviderResult == ValueProviderResult.None)
        {
            return Task.CompletedTask;
        }

        bindingContext.ModelState.SetModelValue(modelName, valueProviderResult);

        var value = valueProviderResult.FirstValue;

        if (string.IsNullOrEmpty(value))
        {
            return Task.CompletedTask;
        }

        var ids = this.idEncoder.Decode(value);

        if (ids.Count == 0)
        {
            return Task.CompletedTask;
        }

        bindingContext.Result = ModelBindingResult.Success(ids[0]);

        return Task.CompletedTask;
    }
}