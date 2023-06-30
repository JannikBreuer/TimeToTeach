using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class AddCourseGradeEntryTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Grade_Class_ClassId",
                table: "Grade");

            migrationBuilder.DropForeignKey(
                name: "FK_Grade_Subject_SubjectId",
                table: "Grade");

            migrationBuilder.DropIndex(
                name: "IX_Grade_ClassId",
                table: "Grade");

            migrationBuilder.DropColumn(
                name: "ClassId",
                table: "Grade");

            migrationBuilder.DropColumn(
                name: "GradeFieldId",
                table: "Grade");

            migrationBuilder.DropColumn(
                name: "Type",
                table: "Grade");

            migrationBuilder.RenameColumn(
                name: "SubjectId",
                table: "Grade",
                newName: "CourseGradeEntryId");

            migrationBuilder.RenameIndex(
                name: "IX_Grade_SubjectId",
                table: "Grade",
                newName: "IX_Grade_CourseGradeEntryId");

            migrationBuilder.CreateTable(
                name: "CourseGradeEntry",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SubjectId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TeacherId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ClassId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DisplayName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Type = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CourseGradeEntry", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CourseGradeEntry_Class_ClassId",
                        column: x => x.ClassId,
                        principalTable: "Class",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CourseGradeEntry_Subject_SubjectId",
                        column: x => x.SubjectId,
                        principalTable: "Subject",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CourseGradeEntry_ClassId",
                table: "CourseGradeEntry",
                column: "ClassId");

            migrationBuilder.CreateIndex(
                name: "IX_CourseGradeEntry_SubjectId",
                table: "CourseGradeEntry",
                column: "SubjectId");

            migrationBuilder.AddForeignKey(
                name: "FK_Grade_CourseGradeEntry_CourseGradeEntryId",
                table: "Grade",
                column: "CourseGradeEntryId",
                principalTable: "CourseGradeEntry",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Grade_CourseGradeEntry_CourseGradeEntryId",
                table: "Grade");

            migrationBuilder.DropTable(
                name: "CourseGradeEntry");

            migrationBuilder.RenameColumn(
                name: "CourseGradeEntryId",
                table: "Grade",
                newName: "SubjectId");

            migrationBuilder.RenameIndex(
                name: "IX_Grade_CourseGradeEntryId",
                table: "Grade",
                newName: "IX_Grade_SubjectId");

            migrationBuilder.AddColumn<Guid>(
                name: "ClassId",
                table: "Grade",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<int>(
                name: "GradeFieldId",
                table: "Grade",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Type",
                table: "Grade",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_Grade_ClassId",
                table: "Grade",
                column: "ClassId");

            migrationBuilder.AddForeignKey(
                name: "FK_Grade_Class_ClassId",
                table: "Grade",
                column: "ClassId",
                principalTable: "Class",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Grade_Subject_SubjectId",
                table: "Grade",
                column: "SubjectId",
                principalTable: "Subject",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
