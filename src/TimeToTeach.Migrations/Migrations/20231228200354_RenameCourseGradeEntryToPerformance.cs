using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class RenameCourseGradeEntryToPerformance : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Grade_CourseGradeEntry_CourseGradeEntryId",
                table: "Grade");

            migrationBuilder.DropTable(
                name: "CourseGradeEntry");

            migrationBuilder.RenameColumn(
                name: "CourseGradeEntryId",
                table: "Grade",
                newName: "PerformanceId");

            migrationBuilder.RenameIndex(
                name: "IX_Grade_CourseGradeEntryId",
                table: "Grade",
                newName: "IX_Grade_PerformanceId");

            migrationBuilder.CreateTable(
                name: "Performance",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    DisplayName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CourseId = table.Column<int>(type: "int", nullable: false),
                    CreatedAtFilterDate = table.Column<DateTime>(type: "date", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Performance", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Performance_Course_CourseId",
                        column: x => x.CourseId,
                        principalTable: "Course",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Performance_CourseId",
                table: "Performance",
                column: "CourseId");

            migrationBuilder.AddForeignKey(
                name: "FK_Grade_Performance_PerformanceId",
                table: "Grade",
                column: "PerformanceId",
                principalTable: "Performance",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Grade_Performance_PerformanceId",
                table: "Grade");

            migrationBuilder.DropTable(
                name: "Performance");

            migrationBuilder.RenameColumn(
                name: "PerformanceId",
                table: "Grade",
                newName: "CourseGradeEntryId");

            migrationBuilder.RenameIndex(
                name: "IX_Grade_PerformanceId",
                table: "Grade",
                newName: "IX_Grade_CourseGradeEntryId");

            migrationBuilder.CreateTable(
                name: "CourseGradeEntry",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CourseId = table.Column<int>(type: "int", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedAtFilterDate = table.Column<DateTime>(type: "date", nullable: false),
                    DisplayName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Type = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CourseGradeEntry", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CourseGradeEntry_Course_CourseId",
                        column: x => x.CourseId,
                        principalTable: "Course",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CourseGradeEntry_CourseId",
                table: "CourseGradeEntry",
                column: "CourseId");

            migrationBuilder.AddForeignKey(
                name: "FK_Grade_CourseGradeEntry_CourseGradeEntryId",
                table: "Grade",
                column: "CourseGradeEntryId",
                principalTable: "CourseGradeEntry",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
