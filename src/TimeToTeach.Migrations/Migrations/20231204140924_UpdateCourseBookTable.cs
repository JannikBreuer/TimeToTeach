using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class UpdateCourseBookTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Homework_SchoolHour_SchoolHourId",
                table: "Homework");

            migrationBuilder.DropForeignKey(
                name: "FK_StudentAttendance_SchoolHour_SchoolHourId",
                table: "StudentAttendance");

            migrationBuilder.DropTable(
                name: "SchoolHour");

            migrationBuilder.DropIndex(
                name: "IX_StudentAttendance_SchoolHourId",
                table: "StudentAttendance");

            migrationBuilder.DropIndex(
                name: "IX_Homework_SchoolHourId",
                table: "Homework");

            migrationBuilder.RenameColumn(
                name: "SchoolHourId",
                table: "Homework",
                newName: "CourseBookEntryId");

            migrationBuilder.AddColumn<Guid>(
                name: "CourseBookEntryId",
                table: "StudentAttendance",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<DateTime>(
                name: "PlannedDate",
                table: "Homework",
                type: "date",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<int>(
                name: "PlannedHour",
                table: "Homework",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "CourseBookEntry",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Date = table.Column<DateTime>(type: "date", nullable: false),
                    Hour = table.Column<int>(type: "int", nullable: false),
                    CourseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CourseBookEntry", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CourseBookEntry_Course_CourseId",
                        column: x => x.CourseId,
                        principalTable: "Course",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_StudentAttendance_CourseBookEntryId",
                table: "StudentAttendance",
                column: "CourseBookEntryId");

            migrationBuilder.CreateIndex(
                name: "IX_Homework_CourseBookEntryId",
                table: "Homework",
                column: "CourseBookEntryId");

            migrationBuilder.CreateIndex(
                name: "IX_CourseBookEntry_CourseId_Date_Hour",
                table: "CourseBookEntry",
                columns: new[] { "CourseId", "Date", "Hour" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Homework_CourseBookEntry_CourseBookEntryId",
                table: "Homework",
                column: "CourseBookEntryId",
                principalTable: "CourseBookEntry",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_StudentAttendance_CourseBookEntry_CourseBookEntryId",
                table: "StudentAttendance",
                column: "CourseBookEntryId",
                principalTable: "CourseBookEntry",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Homework_CourseBookEntry_CourseBookEntryId",
                table: "Homework");

            migrationBuilder.DropForeignKey(
                name: "FK_StudentAttendance_CourseBookEntry_CourseBookEntryId",
                table: "StudentAttendance");

            migrationBuilder.DropTable(
                name: "CourseBookEntry");

            migrationBuilder.DropIndex(
                name: "IX_StudentAttendance_CourseBookEntryId",
                table: "StudentAttendance");

            migrationBuilder.DropIndex(
                name: "IX_Homework_CourseBookEntryId",
                table: "Homework");

            migrationBuilder.DropColumn(
                name: "CourseBookEntryId",
                table: "StudentAttendance");

            migrationBuilder.DropColumn(
                name: "PlannedDate",
                table: "Homework");

            migrationBuilder.DropColumn(
                name: "PlannedHour",
                table: "Homework");

            migrationBuilder.RenameColumn(
                name: "CourseBookEntryId",
                table: "Homework",
                newName: "SchoolHourId");

            migrationBuilder.CreateTable(
                name: "SchoolHour",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CourseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Date = table.Column<DateTime>(type: "date", nullable: false),
                    Hour = table.Column<int>(type: "int", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false)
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

            migrationBuilder.CreateIndex(
                name: "IX_StudentAttendance_SchoolHourId",
                table: "StudentAttendance",
                column: "SchoolHourId");

            migrationBuilder.CreateIndex(
                name: "IX_Homework_SchoolHourId",
                table: "Homework",
                column: "SchoolHourId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_SchoolHour_CourseId_Date_Hour",
                table: "SchoolHour",
                columns: new[] { "CourseId", "Date", "Hour" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Homework_SchoolHour_SchoolHourId",
                table: "Homework",
                column: "SchoolHourId",
                principalTable: "SchoolHour",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_StudentAttendance_SchoolHour_SchoolHourId",
                table: "StudentAttendance",
                column: "SchoolHourId",
                principalTable: "SchoolHour",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
