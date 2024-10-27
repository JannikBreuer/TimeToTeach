using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TimeToTeach.Core.Models.Student
{
    public class StudentModel
    {
        public List<string> ClassNames { get; set; }

        public string LastName { get; set; }

        public string FirstName { get; set; }


        public StudentModel(string lastName, string firstName, List<string> classNames)
        {
            this.LastName = lastName;
            this.FirstName = firstName;
            this.ClassNames = classNames;
        }
    }
}
