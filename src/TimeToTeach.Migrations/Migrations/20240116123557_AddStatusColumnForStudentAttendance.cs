using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TimeToTeach.Migrations.Migrations
{
    /// <inheritdoc />
    public partial class AddStatusColumnForStudentAttendance : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsPresent",
                table: "StudentAttendance");

            migrationBuilder.AddColumn<DateTime>(
                name: "CreatedAt",
                table: "StudentAttendance",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<int>(
                name: "Id",
                table: "StudentAttendance",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Status",
                table: "StudentAttendance",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "StudentAttendance");

            migrationBuilder.DropColumn(
                name: "Id",
                table: "StudentAttendance");

            migrationBuilder.DropColumn(
                name: "Status",
                table: "StudentAttendance");

            migrationBuilder.AddColumn<bool>(
                name: "IsPresent",
                table: "StudentAttendance",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }
    }
}
