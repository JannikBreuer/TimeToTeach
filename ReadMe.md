# TimeToTeach

## EF Migration commands:

1. cd /D D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2. dotnet ef migrations add --context:TimeToTeachContext --project "../TimeToTeach.Migrations" NameOfMigration
3. dotnet ef database update


# Suggestions:

1. Currently we are using a combination of classId and subjectId to get grades and so on. Maybe it does makes sense to create a new table: Course. A course is a combination of a subject and a class

# Todos:

2. Todo: Dem User eine Möglichkeit zu geben, CourseGradeEntries zu löschen + renamen (aktuell nicht möglich)
3. Hausaufgaben zählen nicht mit zur Noten, aber bei der Entnotenübersicht, will man wissen, wie oft ein Student eine Hausaufgabe vergessen hat.
4. Was soll passieren, wenn ein Schüler nicht mehr zu einer Klasse gehört? Sollen dann alle Einträge für ihn gelöscht werden?
   5. Wenn ja --> Muss das noch implementiert werden