using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class RenameGradeNumberColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GradeNumber",
                table: "Grade");

            migrationBuilder.AddColumn<string>(
                name: "GradeWithSign",
                table: "Grade",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GradeWithSign",
                table: "Grade");

            migrationBuilder.AddColumn<float>(
                name: "GradeNumber",
                table: "Grade",
                type: "real",
                nullable: false,
                defaultValue: 0f);
        }
    }
}
