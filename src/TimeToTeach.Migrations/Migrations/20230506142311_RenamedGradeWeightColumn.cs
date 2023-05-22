using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class RenamedGradeWeightColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_GradeWeighting_ClassId",
                table: "GradeWeighting");

            migrationBuilder.DropColumn(
                name: "GradeWeightingType",
                table: "GradeWeighting");

            migrationBuilder.AddColumn<string>(
                name: "Type",
                table: "GradeWeighting",
                type: "nvarchar(450)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_GradeWeighting_ClassId_Type",
                table: "GradeWeighting",
                columns: new[] { "ClassId", "Type" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_GradeWeighting_ClassId_Type",
                table: "GradeWeighting");

            migrationBuilder.DropColumn(
                name: "Type",
                table: "GradeWeighting");

            migrationBuilder.AddColumn<string>(
                name: "GradeWeightingType",
                table: "GradeWeighting",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_GradeWeighting_ClassId",
                table: "GradeWeighting",
                column: "ClassId");
        }
    }
}
