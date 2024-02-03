# TimeToTeach

## EF Migration commands:

1. cd D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2. dotnet ef migrations add --context:TimeToTeachContext --project "../TimeToTeach.Migrations" NameOfMigration
3. dotnet ef database update

## EF Migration sql script commands:

1. cd D:\Git\TimeToTeach\src\TimeToTeach.WebApi
2.

# Suggestions:


# Todos:
2. We often query the database and also check for the teacherId. That makes sense in some case but if the entity we query has the teacher id we can just check after the entity is loaded from the database.
3. Hausaufgaben zählen nicht mit zur Noten, aber bei der Entnotenübersicht, will man wissen, wie oft ein Student eine Hausaufgabe vergessen hat.
4. Was soll passieren, wenn ein Schüler nicht mehr zu einer Klasse gehört? Sollen dann alle Einträge für ihn gelöscht werden?
   5. Wenn ja --> Muss das noch implementiert werden