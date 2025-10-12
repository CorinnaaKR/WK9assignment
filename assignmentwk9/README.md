Requirements
🎯 Set up user sign-up and user login using Clerk.
🎯 Create and display an error/not found page if the user visits a page that doesn’t exist.
🎯 Use 1 or more Radix UI Primitive component, or something similar (e.g. use of a different component library to enhance UX, not just Tailwind).
🎯 Enable users to create a user profile, and input profile information (such as a user biography) using a form. Users and user information should be stored in their own table in the database and handled with an appropriate route.
🎯 Enable users to create posts associated with their Clerk userId. Posts should be displayed on the user’s profile page.

Required
🎯 What requirements did you achieve?
🎯 Were there any requirements or goals that you were unable to achieve?
🎯 If so, what was it that you found difficult about these tasks?

Reflections
I started this project much earlier in the week by doing the set up, setting up the folders that I thought i would need and adding the demo code I thought i would need. Each lesson/workshop we would do, I would take what we learnt and make noptes on how this would fit into my project. I created a wireframe based off what i wanted to create, did the tables underneath, then worked out from that wireframe how my database and tables would need to be structured. I went back through the workshops on relational databases to double check my understanding of the relationships i would need between the tables, and set about creating the tables.
Started creating the posts page and formating the logic struture with detailed notes to keep track of my understanding of the code.
Talked through my database tables with Manny, as I was getting confused around the relationships and how they would, I explained to him the tables I wanted and how I wanted them to link. He suggested getting rid of one of the tables, as it was the same as another table I had. I revised my wire frame and the table structures to accomodate the change. Manny also suggested leaving out on of the tables (categories) until the end so that i could focus on the posts and users tables.
I went back through the demo code to revise authentication with clark, checking the readme for the set up and following all the steps. I tried to run my app (as suggested by the documentation suggests) after setting up the clerk elements in the app, however the page errored on 'module not found'. Read the accompanying documentation and went through the steps to correct the most common problems but it still errored after the changes.
Asked Bertie for help the next day and we discovered I need to add "type":"module" to the package.json - after which the clerk authentification page displayed! YAY whoop whoop! I then tested it with dummy sign on details and after going through authentication, it took me to the homepage.
My next step was to linked the users data to the data table. I asked for help from Manny for this as I couldn't quite visualise how the connections happened, even after looking throuygh the demo code. Manny helped me create a to-do list to follow for the next steps I would need to direct the user to the create profile page.
Feeling overwhelmed with task paralysis today, can't seem to work out how to connect the clerk id to the supabase table or connect the users table to the posts table. Searched for some youtube videos about how to connect clerk to supabase and it came back with connecting them with a secret key which we havent learn. Did have a look through some of my classmates repos to see how they have approached the task and it makes so much sense when I see how theyve done it, but i feel like I'm either going to end up copying their working or doing the thing we havent been taught to make this all work. Have decided I'm going to sumbit everything I've done so far and hopefully come back to it later and try again.
I have at least achieved the authentication bit so I'm really pleased about that.
