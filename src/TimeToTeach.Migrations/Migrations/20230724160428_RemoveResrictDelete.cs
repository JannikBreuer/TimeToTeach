using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class RemoveResrictDelete : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_StudentHomework_Homework_HomeworkId",
                table: "StudentHomework");

            migrationBuilder.AddForeignKey(
                name: "FK_StudentHomework_Homework_HomeworkId",
                table: "StudentHomework",
                column: "HomeworkId",
                principalTable: "Homework",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_StudentHomework_Homework_HomeworkId",
                table: "StudentHomework");

            migrationBuilder.AddForeignKey(
                name: "FK_StudentHomework_Homework_HomeworkId",
                table: "StudentHomework",
                column: "HomeworkId",
                principalTable: "Homework",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
