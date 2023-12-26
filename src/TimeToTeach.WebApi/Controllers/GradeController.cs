using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.WebApi.Models.Dtos.Grade;
using TimeToTeach.WebApi.Models.Requests;
using TimeToTeach.WebApi.Models.Requests.Grade;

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
    public async Task<ActionResult> CreateOrUpdate(CreateOrUpdateGradeRequest request)
    {
        var result = await this.gradeService.CreateOrUpdateGradeAsync(new CreateOrUpdateGrade(request.GradePoints, request.RelatedCourseGradeEntryId, request.RelatedStudentId, this.TeacherUser.Id, request.Comment));
        
        var mappedObject = this.mapper.Map<GradeDto>(result.Value);

        return this.Ok(mappedObject);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        await this.gradeService.DeleteGradeAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }
}
