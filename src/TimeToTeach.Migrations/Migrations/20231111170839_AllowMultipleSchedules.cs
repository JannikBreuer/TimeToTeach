using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class AllowMultipleSchedules : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_CourseSchedule_CourseId",
                table: "CourseSchedule");

            migrationBuilder.CreateIndex(
                name: "IX_CourseSchedule_CourseId",
                table: "CourseSchedule",
                column: "CourseId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_CourseSchedule_CourseId",
                table: "CourseSchedule");

            migrationBuilder.CreateIndex(
                name: "IX_CourseSchedule_CourseId",
                table: "CourseSchedule",
                column: "CourseId",
                unique: true);
        }
    }
}
