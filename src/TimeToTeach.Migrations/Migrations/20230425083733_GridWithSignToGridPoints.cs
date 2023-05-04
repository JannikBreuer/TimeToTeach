using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class GridWithSignToGridPoints : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GradeWithSign",
                table: "Grade");

            migrationBuilder.AddColumn<int>(
                name: "GradePoints",
                table: "Grade",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GradePoints",
                table: "Grade");

            migrationBuilder.AddColumn<string>(
                name: "GradeWithSign",
                table: "Grade",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
