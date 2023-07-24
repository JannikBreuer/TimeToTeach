using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class UpdateClassBookTables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Homework_Course_CourseId",
                table: "Homework");

            migrationBuilder.DropTable(
                name: "HomeworkStudent");

            migrationBuilder.DropIndex(
                name: "IX_Homework_CourseId",
                table: "Homework");

            migrationBuilder.DropColumn(
                name: "CourseId",
                table: "Homework");

            migrationBuilder.CreateTable(
                name: "StudentHomework",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    StudentId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    HomeworkId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CompletionStatus = table.Column<int>(type: "int", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StudentHomework", x => x.Id);
                    table.ForeignKey(
                        name: "FK_StudentHomework_Homework_HomeworkId",
                        column: x => x.HomeworkId,
                        principalTable: "Homework",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_StudentHomework_Student_StudentId",
                        column: x => x.StudentId,
                        principalTable: "Student",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_StudentHomework_HomeworkId",
                table: "StudentHomework",
                column: "HomeworkId");

            migrationBuilder.CreateIndex(
                name: "IX_StudentHomework_StudentId",
                table: "StudentHomework",
                column: "StudentId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "StudentHomework");

            migrationBuilder.AddColumn<Guid>(
                name: "CourseId",
                table: "Homework",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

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
                name: "IX_Homework_CourseId",
                table: "Homework",
                column: "CourseId");

            migrationBuilder.CreateIndex(
                name: "IX_HomeworkStudent_StudentsId",
                table: "HomeworkStudent",
                column: "StudentsId");

            migrationBuilder.AddForeignKey(
                name: "FK_Homework_Course_CourseId",
                table: "Homework",
                column: "CourseId",
                principalTable: "Course",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
