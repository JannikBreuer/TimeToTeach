using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;


[Route("api/grades")]
[Authorize]
public class GradeController : ApiControllerBase
{
    private readonly IGradeService gradeService;
    private readonly IMapper mapper;

    public GradeController(IGradeService gradeService, IMapper mapper)
    {
        this.gradeService = gradeService;
        this.mapper = mapper;
    }

    [HttpPut]
    public async Task<ActionResult> CreateOrUpdate(CreateOrUpdateGradeRequest createOrUpdateGradeRequest)
    {
        var result = await this.gradeService.CreateOrUpdateGradeAsync(new CreateOrUpdateGrade
        {
            Comment = createOrUpdateGradeRequest.Comment,
            RelatedStudentId = createOrUpdateGradeRequest.RelatedStudentId,
            GradePoints = createOrUpdateGradeRequest.GradePoints,
            RelatedCourseGradeEntryId = createOrUpdateGradeRequest.RelatedCourseGradeEntryId,
            TeacherId = this.TeacherUser.Id,
        });

        var mappedObject = this.mapper.Map<GradeDto>(result.Value);

        return this.Ok(mappedObject);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(Guid id)
    {
        await this.gradeService.DeleteGradeAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }
}
