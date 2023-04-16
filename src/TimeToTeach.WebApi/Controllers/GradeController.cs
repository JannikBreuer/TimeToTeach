using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;
using TimeToTeach.WebApi.Models.Requests;
using CreateGrade = TimeToTeach.Core.Models.CreateGrade;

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
    public async Task<ActionResult> GetListByClassSubjectAndType(Guid classId, Guid subjectId, GradeType gradeType)
    {
        var result = await this.gradeService.GetFromSubjectClassAndGradeTypeAsync(subjectId, classId, gradeType, this.TeacherUser.Id);

        return this.Ok(result);
    }

    [HttpPost("batch")]
    public async Task<ActionResult> CreateBatch(CreateGradesRequest createGradesRequest)
    {
        var result = await this.gradeService.CreateGradesAsync(new CreateGrades
        {
            NewGrades = this.mapper.Map<IList<CreateGrade>>(createGradesRequest.NewGrades),
            RelatedClassId = createGradesRequest.RelatedClassId,
            RelatedSubjectId = createGradesRequest.RelatedSubjectId,
            GradeType = createGradesRequest.GradeType
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Grade>, IList<GradeDto>>));
    }
}
