# 🎬 Movie & TV Show Web App (Vanilla JavaScript)

---

### 🎬 Movie & TV Show Web App

🔗 **Live Demo:** https://movie-api-async-await-js.netlify.app/
📂 **Source Code:** https://github.com/Yahan-Botheju/your-repo

---

## 📌 Overview

This is a **Vanilla JavaScript Movie & TV Show Web Application** that integrates with the **TMDB API** to display:

- Popular Movies
- Popular TV Shows
- Movie & TV Show Details
- Search Functionality
- Pagination
- Swiper Slider for Now Playing Movies

---

## ⚙️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Async/Await (Modern JavaScript for handling asynchronous operations)
- Fetch API
- TMDB API
- Swiper.js

---

### 🔄 Async/Await Usage

The project uses **async/await** to handle API requests in a clean and readable way.

#### Why Async/Await?

- Avoids callback hell
- Makes asynchronous code look synchronous
- Improves readability and debugging

#### Where It Is Used

- Fetching data from TMDB API
- Loading movies and TV shows
- Displaying details pages
- Handling search functionality

---

## 🌐 Global Configuration

```js
const global = {
	currentPage: window.location.pathname,
	apiKey: 'YOUR_API_KEY',
	imageUrl: 'https://image.tmdb.org/t/p/w500',
	search: {
		page: 1,
		totalPages: 1,
		totalResults: 0,
	},
};
```

### Purpose

- Stores app-wide configuration
- Tracks current page
- Holds API key and base image URL
- Manages global search state

---

## 🚀 App Initialization

```js
function init() {
	switch (global.currentPage) {
		case '/':
		case '/index.html':
			swiperMovies();
			fetchMovieData();
			break;

		case '/shows':
			fetchShowsData();
			break;

		case '/movie-details':
			showMovieDetails();
			break;

		case '/tv-details':
			showTvShowsDetails();
			break;
	}

	highLightNav();
}
```

### Purpose

- Detects current page
- Calls appropriate functions
- Highlights active navigation link

---

## 🔗 API Fetch Function

```js
async function fetchDataFromAPI(queryString, extraParams = '')
```

### Features

- Fetches data from TMDB API
- Displays loading spinner
- Handles errors
- Returns JSON response

---

## 🎥 Movies & TV Shows

### Fetch Movies

```js
function fetchMovieData()
```

### Fetch TV Shows

```js
function fetchShowsData()
```

### Create Cards

```js
async function createCard(showType)
```

### Features

- Dynamically creates cards
- Displays:
  - Poster Image
  - Title
  - Release Date

- Supports both Movies & TV Shows

---

## 📄 Details Pages

### Movie Details

```js
async function showMovieDetails()
```

### TV Show Details

```js
async function showTvShowsDetails()
```

### Features

- Displays:
  - Poster
  - Title
  - Rating
  - Release Date
  - Description
  - Genres
  - Budget / Revenue (Movies)
  - Episodes (TV Shows)
  - Production Companies

- Dynamic background using backdrop image

---

## 🔍 Search Functionality

### Main Search Redirect

```js
window.location.href = `search.html?query=${type}&value=${input}`;
```

### Fetch Search Results

```js
async function showSearchedValues(page = 1)
```

### Features

- Search Movies or TV Shows
- Displays results dynamically
- Updates page info

---

## 📄 Local Search (Same Page)

```js
async function fetchLocalSearchResults(page = 1)
```

### Features

- Search without page reload
- Maintains local state
- Supports pagination

---

## 📑 Pagination

### Next Button

```js
nextBtn.addEventListener('click');
```

### Previous Button

```js
prevBtn.addEventListener('click');
```

### Features

- Navigate through pages
- Works with both global & local search

---

## 🎞️ Swiper Slider

```js
async function swiperMovies()
```

### Features

- Displays "Now Playing" movies
- Shows:
  - Poster
  - Rating

- Uses Swiper.js for sliding effect

---

## 🎯 Navigation Highlight

```js
function highLightNav()
```

### Features

- Highlights active page link

---

## ❗ Error Handling

- Displays error messages in UI
- Hides main content on failure
- Auto-dismiss error message after 4 seconds

---

## 📁 Project Structure

```
MovieApp-netlify/
│
├── .vscode/
│   └── settings.json
│
├── img/
│   ├── no-image.jpg
│   └── showcase-bg.jpg
│
├── app.js
├── swiper.js
├── index.html
├── shows.html
├── movie-details.html
├── tv-details.html
├── search.html
├── styles.css
├── spinner.css
```

---

## 🔑 Important Notes

- Replace API key with your own TMDB API key
- Ensure all required DOM elements exist
- Add fallback images for missing posters

---

### 💡 Key Highlights

- Built entirely with **Vanilla JavaScript**
- Used **Async/Await** for API handling
- Implemented **clean DOM manipulation** (no `innerHTML`)
- Focused on writing **original, structured, and maintainable code**

---

## ✅ Summary

This project demonstrates:

- API Integration
- DOM Manipulation
- Async/Await Usage
- State Management
- Pagination
- Dynamic UI Rendering

---

## 🙏 Acknowledgement

I completed the **Brad Traversy JavaScript 2.0 course** and would like to thank him for the guidance and structured learning path.

- The **overall project idea / structure** was inspired by the course.
- However, **all code in this project is written by me** based on my own understanding.
- **No code was copy-pasted** - everything was implemented using my own knowledge.

---

---

💡 _A solid beginner-to-intermediate Vanilla JS project showcasing real-world API usage._
