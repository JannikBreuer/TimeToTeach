using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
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

    [HttpGet]
    public async Task<ActionResult> GetListByClassSubjectAndType(Guid classId, Guid subjectId, GradeType type)
    {
        var result = await this.gradeService.GetFromSubjectClassAndGradeTypeAsync(subjectId, classId, type, this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<IList<GradeDto>>(result));
    }

    [HttpPost("batch")]
    public async Task<ActionResult> CreateBatch(CreateGradesRequest createGradesRequest)
    {
        var result = await this.gradeService.CreateGradesAsync(new CreateGrades
        {
            NewGrades = this.mapper.Map<IList<CreateGradeModel>>(createGradesRequest.NewGrades),
            RelatedClassId = createGradesRequest.RelatedClassId,
            RelatedSubjectId = createGradesRequest.RelatedSubjectId,
            GradeType = createGradesRequest.GradeType
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Grade>, IList<GradeDto>>));
    }

    [HttpPut]
    public async Task<ActionResult> CreateOrUpdate(CreateGradeRequest createGradeRequest)
    {
        var result = await this.gradeService.CreateOrUpdateGradeAsync(new TimeToTeach.Core.Models.CreateOrUpdateGrade
        {
            RelatedStudentId = createGradeRequest.RelatedStudentId,
            RelatedClassId = createGradeRequest.RelatedClassId,
            RelatedSubjectId = createGradeRequest.RelatedSubjectId,
            GradeWithSign = createGradeRequest.GradeWithSign,
            GradeType = createGradeRequest.GradeType,
            GradeFieldId = createGradeRequest.GradeFieldId,
            TeacherId = this.TeacherUser.Id
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<GradeModel,GradeDto>));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(Guid id)
    {
        await this.gradeService.DeleteGradeAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }
}
