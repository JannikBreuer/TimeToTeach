# TimeToTeach

## EF Migration commands:

1. cd /D D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2. dotnet ef migrations add --context:TimeToTeachContext --project "../TimeToTeach.Migrations" NameOfMigration
3. dotnet ef database update


# Todos:

3. Hausaufgaben zählen nicht mit zur Noten, aber bei der Entnotenübersicht, will man wissen, wie oft ein Student eine Hausaufgabe vergessen hat.