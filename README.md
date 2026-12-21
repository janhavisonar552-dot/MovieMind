# MovieMind -- The Movie Memory Engine

MovieMind is a full-stack movie discovery application that helps users
find movies from the details they remember. Instead of needing the exact
movie title, users can describe a scene, character, storyline, genre, or
other clues and explore relevant movie results.

## Live Demo

-   **Frontend:** https://movie-mind-lovat.vercel.app/
-   **Backend:** https://moviemind-c6vm.onrender.com
-   **GitHub Repository:**
    https://github.com/janhavisonar552-dot/MovieMind

## Features

-   **Memory-based movie search:** Search for movies using keywords and
    descriptions of remembered scenes or story details.
-   **Relevant movie ranking:** Results are ranked using keyword
    matches, story clues, and movie information.
-   **TMDB integration:** Fetch movie search results and detailed movie
    information from The Movie Database (TMDB).
-   **Movie details:** View overviews, release dates, ratings, runtime,
    genres, cast, crew, production information, and production
    companies.
-   **Similar movies:** Discover other movies related to the selected
    title.
-   **User authentication:** Register and log in using a secure
    password-hashing and token-based authentication flow.
-   **Watchlist:** Add movies to a personal watchlist and remove them
    when no longer needed.
-   **Search history:** Save and view previous searches, with the
    ability to delete history entries.

## Tech Stack

### Frontend

-   React
-   Vite
-   JavaScript
-   CSS
-   React Router
-   Axios
-   Lucide React

### Backend

-   Node.js
-   Express.js
-   JavaScript
-   Axios
-   JSON Web Token (JWT)
-   bcryptjs

### Database and APIs

-   MongoDB Atlas
-   Mongoose
-   TMDB API

### Deployment

-   Vercel -- frontend
-   Render -- backend
-   MongoDB Atlas -- database

## How It Works

1.  A user describes a movie using remembered details.
2.  The frontend sends the description to the backend.
3.  The backend extracts useful keywords and expands selected terms with
    related synonyms.
4.  Movie candidates are fetched from TMDB.
5.  The search engine calculates relevance scores using title and
    overview matches, story clues, and genre information.
6.  Ranked results are returned to the frontend for the user to explore.
7.  When a movie is selected, the app fetches its full details and
    similar movies.

## Run the Project Locally

### Prerequisites

Install the following before starting:

-   Node.js and npm
-   A MongoDB Atlas account or another MongoDB instance
-   A TMDB API key

### 1. Clone the repository

``` bash
git clone https://github.com/janhavisonar552-dot/MovieMind.git
cd MovieMind
```

### 2. Set up the backend

``` bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

``` env
MONGODB_URI=your_mongodb_connection_string
TMDB_API_KEY=your_tmdb_api_key
JWT_SECRET=your_private_jwt_secret
```

Use your own credentials. Do not commit the `.env` file or share its
values publicly.

Start the backend:

``` bash
npm start
```

If the backend `package.json` does not define a `start` script, use:

``` bash
node server.js
```

### 3. Set up the frontend

Open a second terminal from the project root:

``` bash
cd frontend
npm install
npm run dev
```

Vite will show the local development URL in the terminal, usually:

``` text
http://localhost:5173/
```

## Environment Variables

The backend requires these environment variables:

  -----------------------------------------------------------------------
  Variable                            Purpose
  ----------------------------------- -----------------------------------
  `MONGODB_URI`                       MongoDB connection string

  `TMDB_API_KEY`                      TMDB API key used for movie data

  `JWT_SECRET`                        Private secret used to sign and
                                      verify authentication tokens
  -----------------------------------------------------------------------

Never add real credentials to source code, screenshots, README files, or
Git commits. Keep `.env` files out of version control.

## Project Structure

``` text
MovieMind/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

*The structure above is a high-level overview; individual folders may
contain additional files.*

## API Routes

The backend exposes the following route groups:

  --------------------------------------------------------------------------------
  Method                  Endpoint                         Purpose
  ----------------------- -------------------------------- -----------------------
  `POST`                  `/api/movies/search`             Search for movies using
                                                           a remembered
                                                           description

  `GET`                   `/api/movies/:movieId`           Get complete details
                                                           for a movie

  `GET`                   `/api/movies/similar/:movieId`   Get similar movies

  `...`                   `/api/auth`                      Authentication routes

  `...`                   `/api/watchlist`                 Watchlist operations

  `...`                   `/api/history`                   Search history
                                                           operations

  `...`                   `/api/users`                     User-related operations
  --------------------------------------------------------------------------------

Authentication, watchlist, history, and user routes may require a valid
authentication token, depending on the endpoint.

## Deployment

-   The frontend is deployed on Vercel.
-   The backend is deployed on Render.
-   MongoDB Atlas is used for hosted database storage.
-   Backend environment variables are configured in the Render service
    settings, not committed to GitHub.

## Future Improvements

-   Improve semantic understanding of natural-language movie
    descriptions.
-   Add more advanced filtering and sorting options.
-   Improve recommendation relevance.
-   Add additional user profile and personalization features.
-   Improve automated testing and error handling.

## Acknowledgements

-   Movie information is provided by [The Movie Database
    (TMDB)](https://www.themoviedb.org/).
-   Built with React, Node.js, Express, and MongoDB.

------------------------------------------------------------------------

**MovieMind -- Find the movie you remember.**
