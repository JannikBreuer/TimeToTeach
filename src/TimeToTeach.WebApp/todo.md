# Todos:

1. Problem description:
   Currently the font-family in the theme is not assigned to Links. I temporary solved this problem, by defining the font-family manually for links. This is a hack and we have to find a way to set it globaly for all text that exist.

2. Check if current authentication solution in ASP Net is good enough

3. Find a good way on how to handle erros with react query

4. Find out if it is a good practice, to use user inputs (subject name / class name) as url pathes:
   1. Guids benefit: 
      1. We could directly get the class without filtering by subject name (would be fast)
   2. Name benefit:
      1. Looks better in the url --> The user is able to navigate via url --> Sometimes its faster for the user to navigate via Url.
      2. Would fit better in the rest urls