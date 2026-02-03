# TimeToTeach

## EF Migration commands:

1. cd D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2. dotnet ef migrations add --context:TimeToTeachContext --project "../TimeToTeach.Migrations" NameOfMigration
3. dotnet ef database update
