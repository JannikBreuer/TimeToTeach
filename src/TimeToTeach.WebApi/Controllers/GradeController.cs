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
            NewGrades = this.mapper.Map<IList<GradeModel>>(createGradesRequest.NewGrades),
            RelatedClassId = createGradesRequest.RelatedClassId,
            RelatedSubjectId = createGradesRequest.RelatedSubjectId,
            GradeType = createGradesRequest.GradeType
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Grade>, IList<GradeDto>>));
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateGradeRequest createGradeRequest)
    {
        var result = await this.gradeService.CreateGradeAsync(new TimeToTeach.Core.Models.CreateGrade
        {
            RelatedStudentId = createGradeRequest.RelatedStudentId,
            RelatedClassId = createGradeRequest.RelatedClassId,
            RelatedSubjectId = createGradeRequest.RelatedSubjectId,
            GradeNumber = createGradeRequest.GradeNumber,
            GradeType = createGradeRequest.GradeType,
            GradeFieldId = createGradeRequest.GradeFieldId,
            TeacherId = this.TeacherUser.Id
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Grade,GradeDto>));
    }

    [HttpPatch("{id}")]
    public async Task<ActionResult> Update(Guid id, UpdateGradeRequest request)
    {
        var result = await this.gradeService.UpdateGradeAsync(id, this.TeacherUser.Id, request.NewAmount);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Grade, GradeDto>));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(Guid id)
    {
        await this.gradeService.DeleteGradeAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }
}
