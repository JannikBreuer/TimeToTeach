using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class AddNewCourseTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CourseGradeEntry_Class_ClassId",
                table: "CourseGradeEntry");

            migrationBuilder.DropForeignKey(
                name: "FK_CourseGradeEntry_Subject_SubjectId",
                table: "CourseGradeEntry");

            migrationBuilder.DropTable(
                name: "ClassSubject");

            migrationBuilder.DropIndex(
                name: "IX_CourseGradeEntry_ClassId",
                table: "CourseGradeEntry");

            migrationBuilder.DropColumn(
                name: "ClassId",
                table: "CourseGradeEntry");

            migrationBuilder.RenameColumn(
                name: "SubjectId",
                table: "CourseGradeEntry",
                newName: "CourseId");

            migrationBuilder.RenameIndex(
                name: "IX_CourseGradeEntry_SubjectId",
                table: "CourseGradeEntry",
                newName: "IX_CourseGradeEntry_CourseId");

            migrationBuilder.AddColumn<Guid>(
                name: "ClassId",
                table: "Subject",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Course",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TeacherId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SubjectId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ClassId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Course", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Course_Class_ClassId",
                        column: x => x.ClassId,
                        principalTable: "Class",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Course_Subject_SubjectId",
                        column: x => x.SubjectId,
                        principalTable: "Subject",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Course_Teacher_TeacherId",
                        column: x => x.TeacherId,
                        principalTable: "Teacher",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "SchoolHour",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Hour = table.Column<int>(type: "int", nullable: false),
                    CourseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SchoolHour", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SchoolHour_Course_CourseId",
                        column: x => x.CourseId,
                        principalTable: "Course",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Homework",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SchoolHourId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CourseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Homework", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Homework_Course_CourseId",
                        column: x => x.CourseId,
                        principalTable: "Course",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Homework_SchoolHour_SchoolHourId",
                        column: x => x.SchoolHourId,
                        principalTable: "SchoolHour",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "HomeworkStudent",
                columns: table => new
                {
                    HomeworksId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    StudentsId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HomeworkStudent", x => new { x.HomeworksId, x.StudentsId });
                    table.ForeignKey(
                        name: "FK_HomeworkStudent_Homework_HomeworksId",
                        column: x => x.HomeworksId,
                        principalTable: "Homework",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_HomeworkStudent_Student_StudentsId",
                        column: x => x.StudentsId,
                        principalTable: "Student",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Subject_ClassId",
                table: "Subject",
                column: "ClassId");

            migrationBuilder.CreateIndex(
                name: "IX_Course_ClassId",
                table: "Course",
                column: "ClassId");

            migrationBuilder.CreateIndex(
                name: "IX_Course_SubjectId_ClassId",
                table: "Course",
                columns: new[] { "SubjectId", "ClassId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Course_TeacherId",
                table: "Course",
                column: "TeacherId");

            migrationBuilder.CreateIndex(
                name: "IX_Homework_CourseId",
                table: "Homework",
                column: "CourseId");

            migrationBuilder.CreateIndex(
                name: "IX_Homework_SchoolHourId",
                table: "Homework",
                column: "SchoolHourId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_HomeworkStudent_StudentsId",
                table: "HomeworkStudent",
                column: "StudentsId");

            migrationBuilder.CreateIndex(
                name: "IX_SchoolHour_CourseId_Date_Hour",
                table: "SchoolHour",
                columns: new[] { "CourseId", "Date", "Hour" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_CourseGradeEntry_Course_CourseId",
                table: "CourseGradeEntry",
                column: "CourseId",
                principalTable: "Course",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Subject_Class_ClassId",
                table: "Subject",
                column: "ClassId",
                principalTable: "Class",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CourseGradeEntry_Course_CourseId",
                table: "CourseGradeEntry");

            migrationBuilder.DropForeignKey(
                name: "FK_Subject_Class_ClassId",
                table: "Subject");

            migrationBuilder.DropTable(
                name: "HomeworkStudent");

            migrationBuilder.DropTable(
                name: "Homework");

            migrationBuilder.DropTable(
                name: "SchoolHour");

            migrationBuilder.DropTable(
                name: "Course");

            migrationBuilder.DropIndex(
                name: "IX_Subject_ClassId",
                table: "Subject");

            migrationBuilder.DropColumn(
                name: "ClassId",
                table: "Subject");

            migrationBuilder.RenameColumn(
                name: "CourseId",
                table: "CourseGradeEntry",
                newName: "SubjectId");

            migrationBuilder.RenameIndex(
                name: "IX_CourseGradeEntry_CourseId",
                table: "CourseGradeEntry",
                newName: "IX_CourseGradeEntry_SubjectId");

            migrationBuilder.AddColumn<Guid>(
                name: "ClassId",
                table: "CourseGradeEntry",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateTable(
                name: "ClassSubject",
                columns: table => new
                {
                    ClassesId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SubjectsId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ClassSubject", x => new { x.ClassesId, x.SubjectsId });
                    table.ForeignKey(
                        name: "FK_ClassSubject_Class_ClassesId",
                        column: x => x.ClassesId,
                        principalTable: "Class",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ClassSubject_Subject_SubjectsId",
                        column: x => x.SubjectsId,
                        principalTable: "Subject",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CourseGradeEntry_ClassId",
                table: "CourseGradeEntry",
                column: "ClassId");

            migrationBuilder.CreateIndex(
                name: "IX_ClassSubject_SubjectsId",
                table: "ClassSubject",
                column: "SubjectsId");

            migrationBuilder.AddForeignKey(
                name: "FK_CourseGradeEntry_Class_ClassId",
                table: "CourseGradeEntry",
                column: "ClassId",
                principalTable: "Class",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_CourseGradeEntry_Subject_SubjectId",
                table: "CourseGradeEntry",
                column: "SubjectId",
                principalTable: "Subject",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
