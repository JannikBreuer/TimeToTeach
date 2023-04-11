using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedGridTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Number",
                table: "Grade",
                newName: "GradeFieldId");

            migrationBuilder.AddColumn<float>(
                name: "GradeNumber",
                table: "Grade",
                type: "real",
                nullable: false,
                defaultValue: 0f);

            migrationBuilder.AddColumn<int>(
                name: "Type",
                table: "Grade",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GradeNumber",
                table: "Grade");

            migrationBuilder.DropColumn(
                name: "Type",
                table: "Grade");

            migrationBuilder.RenameColumn(
                name: "GradeFieldId",
                table: "Grade",
                newName: "Number");
        }
    }
}
