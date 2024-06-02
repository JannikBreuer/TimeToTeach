using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class HomeworkFile_HomeworkId_OnDelete_SetNull : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_HomeworkFile_Homework_HomeworkId",
                table: "HomeworkFile");

            migrationBuilder.AddForeignKey(
                name: "FK_HomeworkFile_Homework_HomeworkId",
                table: "HomeworkFile",
                column: "HomeworkId",
                principalTable: "Homework",
                principalColumn: "Id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_HomeworkFile_Homework_HomeworkId",
                table: "HomeworkFile");

            migrationBuilder.AddForeignKey(
                name: "FK_HomeworkFile_Homework_HomeworkId",
                table: "HomeworkFile",
                column: "HomeworkId",
                principalTable: "Homework",
                principalColumn: "Id");
        }
    }
}
