using Azure;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Azure.Storage.Sas;
using Microsoft.IdentityModel.Tokens;
using TimeToTeach.Core.Interfaces.Storage;
using TimeToTeach.Core.Models.Storage;

namespace TimeToTeach.Infrastructure.Storage;

public class BlobStorageService : IStorageService
{
    private readonly StorageConfiguration configuration;

    public BlobStorageService(StorageConfiguration configuration)
    {
        this.configuration = configuration;
    }

    public async Task<List<FileUploadResult>> UploadFilesAsync(string containerName, List<IFile> files)
    {
        if (files.IsNullOrEmpty())
        {
            return [];
        }

        List<FileUploadResult> fileUploadResults = [];
        var blobServiceClient = new BlobServiceClient(configuration.ConnectionString);
        var containerClient = blobServiceClient.GetBlobContainerClient(containerName);

        await containerClient.CreateIfNotExistsAsync();

        var userDelegationKey = await blobServiceClient.GetUserDelegationKeyAsync(null, DateTimeOffset.UtcNow.AddDays(this.configuration.ExpirationDays));
        
        foreach (var file in files)
        {
            var blobName = $"{file.FileName.ToLower()}-{DateTime.UtcNow}";
            
            Response<BlobContentInfo>? response = await containerClient.UploadBlobAsync(blobName, file.OpenReadStream());

            if (!response.HasValue)
            {
                fileUploadResults.Add(new FileUploadResult(response.HasValue, file.FileName, null));
                continue;
            }
            
            var sasBlobUrl = this.GenerateSasBlobUrl(blobServiceClient.AccountName, userDelegationKey, containerClient, blobName);
            fileUploadResults.Add(new FileUploadResult(response.HasValue, file.FileName, sasBlobUrl));
        }

        return fileUploadResults;
    }

    private string GenerateSasBlobUrl(string accountName, UserDelegationKey userDelegationKey, BlobContainerClient blobContainerClient, string blobName)
    {
        var sasBuilder = new BlobSasBuilder
        {
            BlobContainerName = blobContainerClient.Name,
            BlobName = blobName,
            Resource = "b",
            ExpiresOn = DateTimeOffset.UtcNow.AddDays(this.configuration.ExpirationDays)
        };
        sasBuilder.SetPermissions(BlobSasPermissions.Read);
        var blobClient = blobContainerClient.GetBlobClient(blobName);
        var blobUriBuilder = new BlobUriBuilder(blobClient.Uri)
        {
            Sas = sasBuilder.ToSasQueryParameters(userDelegationKey, accountName)
        };

        return blobUriBuilder.ToUri().AbsoluteUri;
    }
}
