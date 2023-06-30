# TimeToTeach

## EF Migration commands:

1. cd /D D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2. dotnet ef migrations add --context:TimeToTeachContext --project "../TimeToTeach.Migrations" NameOfMigration
3. dotnet ef database update


# Suggestions:

1. Currently we are using a combination of classId and subjectId to get grades and so on. Maybe it does makes sense to create a new table: Course. A course is a combination of a subject and a class

# Todos:

3. Hausaufgaben zählen nicht mit zur Noten, aber bei der Entnotenübersicht, will man wissen, wie oft ein Student eine Hausaufgabe vergessen hat.