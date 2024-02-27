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
        
        var containerClient = new BlobContainerClient(configuration.ConnectionString, containerName);

        await containerClient.CreateIfNotExistsAsync();
        
        foreach (var file in files)
        {
            var fileExtension = Path.GetExtension(file.FileName);
            
            var blobName = $"{Guid.NewGuid()}{fileExtension}";
            
            Response<BlobContentInfo>? response = await containerClient.UploadBlobAsync(blobName, file.OpenReadStream());

            if (!response.HasValue)
            {
                fileUploadResults.Add(new FileUploadResult(response.HasValue, file.FileName, null));
                continue;
            }
            
            var sasBlobUrl = this.GenerateSasBlobUrl(containerClient, blobName);
            fileUploadResults.Add(new FileUploadResult(response.HasValue, file.FileName, sasBlobUrl));
        }

        return fileUploadResults;
    }

    private string GenerateSasBlobUrl(BlobContainerClient blobContainerClient, string blobName)
    {
        var sasBuilder = new BlobSasBuilder
        {
            BlobContainerName = blobContainerClient.Name,
            BlobName = blobName,
            Resource = "b",
            ExpiresOn = DateTimeOffset.UtcNow.AddDays(this.configuration.ExpirationDays)
        };
        
        sasBuilder.SetPermissions(BlobSasPermissions.Read);
        
        return blobContainerClient.GetBlobClient(blobName).GenerateSasUri(
            sasBuilder
        ).AbsoluteUri;
    }
}
