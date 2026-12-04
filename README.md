# Movie Explorer

Movie Explorer is a movie discovery web application I developed as part of my Frontend Development Internship at SapphireIQ.

The application uses the TMDB API to display trending and popular movies. Users can search for movies, view detailed information, explore cast members, watch available trailers and save their favourite movies.

## Features

- Browse trending and popular movies.
- Search for movies by title.
- View movie details, ratings and descriptions.
- Explore movie cast information.
- Watch available movie trailers.
- Add and remove movies from favourites.
- Save favourite movies using localStorage.
- Automatically load more movies while scrolling.
- Responsive design for mobile, tablet and desktop.

## Technologies Used

- React.js
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- TMDB API
- Context API
- localStorage
- IntersectionObserver

## Project Structure

```text
movie-explorer/
│
├── public/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieRow.jsx
│   │   └── SearchBar.jsx
│   │
│   ├── context/
│   │   └── FavoritesContext.jsx
│   │
│   ├── hooks/
│   │   └── useDebounce.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Favorites.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── tmdb.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

To run this project on your local machine:

**1. Clone the repository**

```bash
git clone https://github.com/Afraazz/movie-explorer.git
```

**2. Open the project folder**

```bash
cd movie-explorer
```

**3. Install the dependencies**

```bash
npm install
```

**4. Configure the TMDB API**

Create a `.env` file in the root directory and add your TMDB API access token:

```env
VITE_TMDB_ACCESS_TOKEN=your_tmdb_access_token
```

You can get an API access token from the [TMDB developer website](https://developer.themoviedb.org/).

**5. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Build for Production

To create the production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## What I Learned

While developing this project, I got practical experience with:

- Creating reusable components in React.
- Fetching data from an external API.
- Using React hooks such as useState and useEffect.
- Implementing search with debounce.
- Working with React Router for navigation.
- Managing shared state using Context API.
- Saving data in localStorage.
- Implementing infinite scrolling using IntersectionObserver.
- Building responsive layouts using Tailwind CSS.

## Project Details

**Project Name:** Movie Explorer

**Internship:** SapphireIQ

**Role:** Frontend Development Intern

**Project Type:** Internship Project

**Developer:** Mohammad Afraz

**GitHub Repository:** https://github.com/Afraazz/movie-explorer

---

This project was developed as part of my learning and practical experience during the SapphireIQ Frontend Development Internship.

Movie data and images are provided by TMDB. This project is not endorsed or certified by TMDB.