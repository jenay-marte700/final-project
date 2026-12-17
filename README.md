# MEDP33100 - Final Project: Public Archive

## Live Demo

- Include a link to the live version of the project hosted on Render.
https://songs-on-repeat.onrender.com 

## Project Overview

- Songs on Repeat is an interactive public archive where people can anonymously share songs they like and share why they love it. The purpose of this project is to create a space where people can discover new music and share their own favorite songs. 

- Users can submit a song title, artist, genre, mood, reason, and an optional youtube link that can be viewed in the media player. 

## Endpoints

- List all the endpoints of the API in this project with a brief description of what each endpoint does.
- GET - Shows the homepage, submission form, and all the songs in the archive
- GET /entries - gets all song submissions from the mongoDB database
- POST/ entries - recieves new song submissions and saves to the mongoDB database
- GET / player - shows the media player and gets the song submissions containing youtube links.

## Technologies Used

- List the technologies and tools used in the project:
    - **Languages**: HTML, CSS, JavaScript
    - **Libraries**: (e.g., GSAP for animations)
    - **Other**: MongoDB Atlas, VS Code, GitHub, Render, YouTube, Flexbox, Transitions

## Credits

- List any third-party assets used in the project (e.g., sound effects, images, fonts) and provide proper attribution.
- Acknowledge any resources, tutorials, or references you used to help complete the project.

Fonts
- [Rubik Dirt](https://fonts.google.com/specimen/Rubik+Dirt)
- [Play](https://fonts.google.com/specimen/Play) 

Images
- https://wmpskinsarchive.neocities.org 
- https://www.glitter-graphics.com/search?tags=music&categoryID=64&page=3 

Coding help
- https://www.w3schools.com/html/html_iframe.asp 
- w3schools tutorials

Test song

title - Capable of Love
artist - PinkPantheress
genre - Electronic Pop
Mood - Bittersweet
reason- I like the combination of emotional lyrics and ubeat instrumentals.

 https://youtu.be/fd6tyv8GowY?si=5TFkQrBHCdzKUEVN 


## Future Enhancements

- List any features you would’ve liked to add if given more time

- A search bar that allows users to search for specific artists or songs
- interactive filters that organize submissions by genre or mood
- a "Like" button that lets users interact with other submissions
- more animations

