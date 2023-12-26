using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Interfaces.Services
{
    public interface IHomeworkService
    {
        Task<List<DueHomework>> GetDueHomeworksAsync(Guid courseId, DateOnly date, int hour, bool asNoTracking);
    }
}
