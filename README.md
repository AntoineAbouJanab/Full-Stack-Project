# Campus Guide Movie Explorer

## Student Name

Antoine Abou Janab

## API Used

This project uses The Movie Database (TMDB) API.

- API purpose: search movies by title.
- API page: `discover.html`
- API client: `js/apiClient.js`
- Movie service: `js/movieService.js`
- API key configuration: Vercel environment variable named `TMDB_READ_ACCESS_TOKEN`

Important note: the TMDB token is not stored in the frontend files. The browser calls the local Vercel API route, and the Vercel function reads the token from the `TMDB_READ_ACCESS_TOKEN` environment variable.

## Project Description

Campus Guide Movie Explorer is a static movie discovery website built for a university final project. It uses semantic HTML5, hand-written CSS3, Bootstrap 5, and vanilla JavaScript with ES6 classes.

The website includes:

- A home page with curated movie recommendations from local JavaScript data.
- A Discover page that searches TMDB movie data by title.
- Pagination for fetched API results.
- A Contact page with a custom real-time validated form.

The project does not use React, Next.js, TypeScript, jQuery, or any build tool.

## Screenshots

### Desktop View

![Desktop view of Campus Guide Movie Explorer](screenshots/desktop.png)

### Tablet View

![Tablet view of Campus Guide Movie Explorer](screenshots/tablet.png)

### Mobile View

![Mobile view of Campus Guide Movie Explorer](screenshots/mobile.png)

## Custom Requirement

My custom front-end requirement is a contact form with styled inputs and real-time validation.

This is implemented in `js/app.js` using the `ContactFormValidator` ES6 class. The form validates:

- Name
- Email
- Subject
- Message

Validation messages appear while the user types. The submit button stays disabled until all fields are valid. When the form is valid and submitted, the page shows a styled success alert. The form does not send data to a backend because this is a static website.

## AI-Use Appendix

### Tools Used

- ChatGPT for help building different parts of the project, debugging, cleanup, and README drafting.
- Browser developer tools for checking layout and responsiveness.
- Node.js syntax checks, including `node --check js/app.js`.
- PowerShell terminal commands for checking files and local links.

ChatGPT was used as an assistant during development, but it was not used to generate the whole project in one prompt. The project was built and revised step by step.

### Prompts Used

Examples of actual prompts used during development:

1. "Create the initial static website structure with index.html, discover.html, contact.html, css/styles.css, js/app.js, README.md, .gitignore."
2. "Implement the Discover page movie search using the existing ApiClient and MovieService classes."
3. "Implement my unique front-end requirement: a contact form with styled inputs and real-time validation."

### What ChatGPT Got Wrong

1. ChatGPT initially left old weather/Open-Meteo wording in some project text after the project changed to TMDB movie search.
   - How I found it: during final cleanup, I searched the files for `weather` and `Open-Meteo`.
   - How I fixed it: I updated the stale text in the home page and README so the project consistently describes TMDB movie search.

2. The first README file tree contained broken characters instead of clean ASCII tree formatting.
   - How I found it: I opened `README.md` and saw corrupted characters in the project structure section.
   - How I fixed it: I rewrote the file tree using plain ASCII characters.

3. The first API direction used a weather API before the project direction changed to movies.
   - How I found it: the Discover page still described weather data even after the movie API files were added.
   - How I fixed it: I replaced the weather UI with a TMDB movie search form using `ApiClient` and `MovieService`.

## Deployment

This project is deployed with Vercel so the TMDB token can stay private in an environment variable.

### Vercel

1. Push the project to a GitHub repository.
2. Import the GitHub repository into Vercel.
3. In Vercel project settings, add an environment variable:
   - Name: `TMDB_READ_ACCESS_TOKEN`
   - Value: my TMDB read access token
4. Deploy the project.
5. Opened the deployed URL and tested the Discover page movie search.

## Live Demo

https://full-stack-project-zeta-three.vercel.app/index.html
