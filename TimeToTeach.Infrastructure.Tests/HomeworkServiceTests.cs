using Azure.Storage.Blobs;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using Moq;
using Testcontainers.Azurite;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Storage;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.Core.Services;
using TimeToTeach.Infrastructure.Data;
using TimeToTeach.Infrastructure.Data.Repositories;
using TimeToTeach.Infrastructure.Storage;
using File = TimeToTeach.Core.Models.DataFile.File;
using HomeworkFile = TimeToTeach.Core.Models.Homework.HomeworkFile;

namespace TimeToTeach.Infrastructure.Tests;

public class HomeworkServiceTests : IAsyncLifetime
{
    private HomeworkService sut = null!;

    private TimeToTeachContext dbContext = null!;

    private AzuriteContainer azuriteContainer = null!;

    private StorageConfiguration storageConfiguration = null!;

    [Fact]
    public async Task CreateNewPlannedHomeworksAsync_HomeworkWithFile_AddsFileToBlobStorageAndReturnsNewHomework()
    {
        // Arrange
        const int teacherId = 1;

        const string fileName = "anyFile.txt";
        
        var blobContainerClient = new BlobContainerClient(this.storageConfiguration.ConnectionString, $"teacher-{teacherId}");
        
        var course = new Course
        {
            Class = new Class
            {
                Students = new List<Student>
                {
                    new() { Id = 1 }
                }
            }
        };
        
        var fileStream = new MemoryStream();
        byte[] fileContent = [1];
            fileStream.Write(fileContent, 0, fileContent.Length);
        fileStream.Seek(0, SeekOrigin.Begin);

        var newPlannedHomeworks = new List<NewPlannedHomework>
        {
            new("Test", DateOnly.FromDateTime(DateTime.UtcNow.AddDays(1)), 1, new List<IFile>
            {
                new File(fileName, fileStream, fileContent.Length, "text/plain")
            })
        };
        
        // Act
        var result = await this.sut.CreateNewPlannedHomeworksAsync(newPlannedHomeworks, course, teacherId);

        // Assert
        result.Count.Should().Be(1);

        var homework = result.First();

        homework.HomeworkFiles.Count.Should().Be(1);

        (await blobContainerClient.ExistsAsync()).Value.Should().BeTrue();

        var existingBlobs = blobContainerClient.GetBlobs().ToList();

        existingBlobs.Count.Should().Be(1);

        existingBlobs.First().Name.Should().Contain(fileName);
    }
    
    [Fact]
    public async Task CreateNewPlannedHomeworksAsync_ClassWithStudents_CreatesStudentHomeworksForAllStudentsOfTheClass()
    {
        // Arrange
        const int teacherId = 1;

        var course = new Course
        {
            Class = new Class
            {
                Students = new List<Student>
                {
                    new() { Id = 1 },
                    new() { Id = 2 }
                }
            }
        };
        
        var newPlannedHomeworks = new List<NewPlannedHomework>
        {
            new("Test", DateOnly.FromDateTime(DateTime.UtcNow.AddDays(1)), 1, new List<IFile>())
        };
        
        // Act
        var result = await this.sut.CreateNewPlannedHomeworksAsync(newPlannedHomeworks, course, teacherId);

        // Assert
        result.Count.Should().Be(1);

        var homework = result.First();

        homework.HomeworkFiles.Count.Should().Be(0);

        homework.StudentHomeworks.Count.Should().Be(course.Class.Students.Count);

        homework.StudentHomeworks
            .Select(x => x.CompletionStatus)
            .All(x => x == HomeworkCompletionStatus.NotDone).Should().BeTrue();
    }

    [Fact]
    public async Task UpdateHomeworkListAsync_HomeworkEntryWithAllPropertiesUpdated_ReturnsHomeworkWithAllPropertiesUpdated()
    {
        // Arrange
        const int teacherId = 1;
                
        var course = new Course
        {
            Class = new Class
            {
                Students = new List<Student>
                {
                    new() { Id = 1 }
                }
            }
        };

        var existingPlannedHomeworks = new List<Homework>()
        {
            new()
            {
               Id = 1,
               Title = "Test",
               PlannedDate = DateOnly.FromDateTime(DateTime.UtcNow),
               PlannedHour = 2,
               HomeworkFiles = new List<Core.Entities.HomeworkFile>
               {
                   new()
                   {
                       Delete = false,
                       FileName = "test",
                       FileUrl = "any",
                   }
               }
            }
        };

        var expectedHomework = new UpdatedPlannedHomework
            {
                HomeworkId = 1,
                Title = "UpdatedTitle", 
                PlannedDate = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(1)),
                PlannedHour = 6, 
                Files = new List<HomeworkFile>(), 
                NewFiles = null
            };
        
        var updatedPlannedHomeworks = new List<UpdatedPlannedHomework>
        {
          expectedHomework  
        };
        
        // Act
        var homeworks = await this.sut.UpdateHomeworkListAsync(course, teacherId, existingPlannedHomeworks, updatedPlannedHomeworks, new List<NewPlannedHomework>());
        
        // Assert
        homeworks.Count.Should().Be(1);

        var homework = homeworks.First();

        homework.Title.Should().Be(expectedHomework.Title);
        homework.PlannedHour.Should().Be(expectedHomework.PlannedHour);
        homework.PlannedDate.Should().Be(expectedHomework.PlannedDate);

        // They will get removed from ef after saving changes
        homework.HomeworkFiles.Count.Should().Be(1);

        var homeworkFile = homework.HomeworkFiles.First();

        homeworkFile.Delete.Should().BeTrue();
        homeworkFile.HomeworkId.Should().BeNull();
    }

    [Fact]
    public async Task UpdateHomeworkListAsync_UpdatedHomeworkWithNewFile_UploadsNewFileAndReturnsHomeworkWithNewFile()
    {
        // Arrange
        const int teacherId = 1;
                
        var course = new Course
        {
            Class = new Class
            {
                Students = new List<Student>
                {
                    new() { Id = 1 }
                }
            }
        };

        var existingPlannedHomeworks = new List<Homework>()
        {
            new()
            {
                Id = 1,
                Title = "Test",
                PlannedDate = DateOnly.FromDateTime(DateTime.UtcNow),
                PlannedHour = 2,
                HomeworkFiles = []
            }
        };
        
        const string fileName = "anyFile.txt";
        
        var blobContainerClient = new BlobContainerClient(this.storageConfiguration.ConnectionString, $"teacher-{teacherId}");

        var fileStream = new MemoryStream();
        byte[] fileContent = [1];
        fileStream.Write(fileContent, 0, fileContent.Length);
        fileStream.Seek(0, SeekOrigin.Begin);
        
        var expectedHomework = new UpdatedPlannedHomework
        {
            HomeworkId = 1, 
            Title = "Test", 
            PlannedDate = DateOnly.FromDateTime(DateTime.UtcNow), 
            PlannedHour = 2, 
            Files = new List<HomeworkFile>(), 
            NewFiles = new List<IFile>
        {
            new File(fileName, fileStream, fileContent.Length, "text/plain")
        }
            
        };
        
        var updatedPlannedHomeworks = new List<UpdatedPlannedHomework>
        {
            expectedHomework  
        };
        
        // Act
        var homeworks = await this.sut.UpdateHomeworkListAsync(course, teacherId, existingPlannedHomeworks, updatedPlannedHomeworks, new List<NewPlannedHomework>());

        // Assert

        homeworks.Count.Should().Be(1);

        var homework = homeworks.First();

        homework.HomeworkFiles.Count.Should().Be(1);

        var homeworkFile = homework.HomeworkFiles.First();

        homeworkFile.Delete = false;

        homeworkFile.FileName.Should().Be(fileName);
        
        (await blobContainerClient.ExistsAsync()).Value.Should().BeTrue();

        var existingBlobs = blobContainerClient.GetBlobs().ToList();

        existingBlobs.Count.Should().Be(1);

        existingBlobs.First().Name.Should().EndWith(".txt");
    }
    
    public async Task InitializeAsync()
    {
        await StartAzuriteContainerAsync();
        
        this.SetupSut();
    }

    private void SetupSut()
    {
        this.dbContext = new TimeToTeachContext(new DbContextOptionsBuilder<TimeToTeachContext>().UseInMemoryDatabase(Guid.NewGuid().ToString()).Options);

        var unitOfWorkMock = new Mock<IUnitOfWork>();

        unitOfWorkMock.SetupGet(uow => uow.HomeworkRepository)
            .Returns(new HomeworkRepository(this.dbContext));

        unitOfWorkMock.SetupGet(uow => uow.StudentRepository)
            .Returns(new StudentRepository(this.dbContext));

        unitOfWorkMock.SetupGet(uow => uow.StudentHomeworkRepository)
            .Returns(new StudentHomeworkRepository(this.dbContext));

        this.sut = new HomeworkService(unitOfWorkMock.Object, new BlobStorageService(this.storageConfiguration));
    }

    private async Task StartAzuriteContainerAsync()
    {
        this.azuriteContainer = new AzuriteBuilder().Build();

        await this.azuriteContainer.StartAsync();

        this.storageConfiguration = new StorageConfiguration
        {
            ConnectionString = this.azuriteContainer.GetConnectionString(),
            ExpirationDays = 365
        };
    }

    public async Task DisposeAsync()
    {
        await this.azuriteContainer.DisposeAsync();
    }
}
