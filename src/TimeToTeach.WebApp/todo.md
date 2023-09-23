# Todos:

1. Problem description:
   Currently the font-family in the theme is not assigned to Links. I temporary solved this problem, by defining the font-family manually for links. This is a hack and we have to find a way to set it globaly for all text that exist.

2. CUrrently I just duplicated the code for the sliders.The best way would be to summarize the sliders in a seperate component.
   1. We can just write a component for editandcreateClassDialog, because they have the same inputs --> I already created one but stopped for now.

3. Currently we are alwayse adding new entries in react query to the end of the list. We should reorder the list afterwards so the correct order is displayed to the user
4. Currently we are skipping the error handling part. This has to be done in the future!

5. Currently you can delete a class and a subject -->
   1. If this should be possible, we have to update the course queries