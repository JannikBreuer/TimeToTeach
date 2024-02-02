using Azure;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Microsoft.IdentityModel.Tokens;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Storage;

public class BlobStorageService : IStorageService
{
    private readonly StorageConfiguration configuration;

    public BlobStorageService(StorageConfiguration configuration)
    {
        this.configuration = configuration;
    }
    
    public async Task<Result> UploadFilesAsync(string containerName, List<IFile> files)
    {
        // Todo: Return file urls

        if (files.IsNullOrEmpty())
        {
            // Maybe return error result
            return new Result();
        }

        List<FileUploadResult> fileUploadResults = [];
        var blobServiceClient = new BlobServiceClient(configuration.ConnectionString);
        var containerClient = blobServiceClient.GetBlobContainerClient(containerName);

        await containerClient.CreateIfNotExistsAsync();

        foreach (var file in files)
        {
            Response<BlobContentInfo>? response = await containerClient.UploadBlobAsync(file.FileName, file.OpenReadStream());
            
            fileUploadResults.Add(new FileUploadResult(response.HasValue, response.Value.BlobSequenceNumber));
        }
    }
}