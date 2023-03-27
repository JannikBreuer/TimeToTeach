using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;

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
    public async Task<ActionResult> GetList(Guid studentId, string className, GradeType gradeType)
    {
        var result = await this.gradeService.GetFromStudentClassAndGradeTypeAsync(studentId, className, gradeType, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Grade>, IList<GradeDto>>));
    }

    // [HttpPost]
    // public async Task<ActionResult> CreateBatch(IList<CreateGradeRequest> createGradeBatchRequest)
    // {
    //
    // }
}
