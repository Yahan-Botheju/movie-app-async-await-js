const global = {
	currentPage: window.location.pathname,
	apiKey: 'YOUR_TMDB_API_KEY',
	imageUrl: 'https://image.tmdb.org/t/p/w500',
	search: {
		page: 1,
		totalPages: 1,
		totalResults: 0,
	},
};

console.log(window.location.pathname);
console.log(global.currentPage);

const localSearch = {
	page: 1,
	totalPages: 1,
};

function highLightNav() {
	const links = document.querySelectorAll('.nav-links');
	links.forEach((item) => {
		const linkPath = new URL(item.href).pathname;
		if (linkPath === global.currentPage) {
			item.classList.add('high-light');
		}
	});
}

function init() {
	switch (global.currentPage) {
		case '/':
		case '/index.html':
			swiperMovies();
			fetchMovieData();
			break;

		case '/shows':
		case '/shows.html':
			fetchShowsData();
			break;

		case '/movie-details':
		case '/movie-details.html':
			showMovieDetails();
			break;

		case '/tv-details':
		case '/tv-details.html':
			showTvShowsDetails();
			break;

		case '/search':
		case '/search.html':
			break;
	}

	highLightNav();
}

document.addEventListener('DOMContentLoaded', init);

// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchDataFromAPI(queryString, extraParams = '') {
	try {
		/* show the spinner */
		document.querySelector('.loader').classList.add('display-loader');
		document.querySelector('.spinner-container').classList.add('display-el');

		const res = await fetch(
			`https://api.themoviedb.org/3/${queryString}?api_key=${global.apiKey}${extraParams}`,
		);

		// await sleep(1000);

		if (!res.ok) {
			throw new Error('Response Failed..!!');
		}
		/* hide the spinner */
		document.querySelector('.loader').classList.remove('display-loader');
		document.querySelector('.spinner-container').classList.remove('display-el');

		return await res.json();
	} catch (error) {
		/* Error Message */
		document.querySelector('.error-message p').textContent =
			`${error.name} ${error.message}`;
		document.querySelector('.message-container').classList.add('display-el');

		setTimeout(() => {
			document
				.querySelector('.message-container')
				.classList.remove('display-el');
		}, 4000);
	}

	/* Hide all the elements */
	document.querySelector('header').classList.add('hide-el');
	document.querySelector('main').classList.add('hide-el');
	document.querySelector('footer').classList.add('hide-el');
}

const movieCardContainer = document.querySelector('.movie-card-container');
/* Fetch Movies Details */
function fetchMovieData() {
	createCard('movie');
}

const showCardContainer = document.querySelector('.shows-card-container');
/* Fetch Tv shows Details */
function fetchShowsData() {
	createCard('tv');
}

/* create Card */
async function createCard(showType) {
	const iterateCards = await fetchDataFromAPI(`${showType}/popular`);

	iterateCards.results.forEach((item) => {
		const card = document.createElement('div');
		card.className = 'card';

		const a = document.createElement('a');
		a.href =
			showType === 'movie'
				? `movie-details.html?id=${item.id}`
				: `tv-details.html?id=${item.id}`;

		const img = document.createElement('img');
		img.src = item.poster_path
			? `${global.imageUrl}${item.poster_path}`
			: '/img/no-image.jpg';

		a.appendChild(img);
		card.appendChild(a);

		const cardText = document.createElement('div');
		cardText.className = 'card-text';

		const h4 = document.createElement('h4');
		h4.textContent = showType === 'movie' ? item.title : item.original_name;

		const p = document.createElement('p');
		p.textContent = `Release: ${showType === 'movie' ? item.release_date : item.first_air_date}`;

		cardText.appendChild(h4);
		cardText.appendChild(p);
		card.appendChild(cardText);

		const container =
			showType === 'movie' ? movieCardContainer : showCardContainer;
		if (!container) return;
		container.appendChild(card);
	});
}

/* Movie Show details */
async function showMovieDetails() {
	const params = new URLSearchParams(window.location.search);
	const movieId = params.get('id');

	const getMovieDetails = await fetchDataFromAPI(`movie/${movieId}`);

	document.querySelector('.movie-img img').src = getMovieDetails.poster_path
		? `${global.imageUrl}${getMovieDetails.poster_path}`
		: '/img/no-image.jpg';

	document.querySelector('.movie-title h2').textContent = getMovieDetails.title;

	const ratingEl = document.querySelector('.details h4');
	const star = ratingEl.querySelector('i');
	ratingEl.textContent = ` ${getMovieDetails.vote_average.toFixed()}/10`;
	ratingEl.prepend(star);

	document.getElementById('releaseDate').textContent =
		`Release Date: ${getMovieDetails.release_date}`;

	document.getElementById('movieDescription').textContent =
		getMovieDetails.overview;

	const genre = document.querySelector('.movie-genre');
	getMovieDetails.genres.forEach(({ name }) => {
		const para = document.createElement('p');
		para.textContent = name;
		genre.appendChild(para);
	});

	const movieCosts = document.querySelectorAll('.movie-costs p');
	movieCosts[0].querySelector('span').textContent = 'Budget: ';
	movieCosts[0].append(`$${getMovieDetails.budget.toLocaleString()}`);
	movieCosts[1].querySelector('span').textContent = 'Revenue: ';
	movieCosts[1].append(`$${getMovieDetails.revenue.toLocaleString()}`);
	movieCosts[2].querySelector('span').textContent = 'Runtime: ';
	movieCosts[2].append(`${getMovieDetails.runtime} minutes`);
	movieCosts[3].querySelector('span').textContent = 'Status: ';
	movieCosts[3].append(`${getMovieDetails.status}`);

	const productionCompanies = document.querySelector('.production-company');

	const para = document.createElement('p');
	para.textContent = getMovieDetails.production_companies
		.map((companies) => companies.name)
		.join(', ');
	productionCompanies.appendChild(para);

	document.getElementById('movieDetails').style.background =
		`linear-gradient(rgba(2, 13, 24, 0.9), rgba(2, 13, 24, 0.93)), url(${global.imageUrl}${getMovieDetails.backdrop_path}) no-repeat center center/cover`;
}

/* Tv show Details */
async function showTvShowsDetails() {
	const params = new URLSearchParams(window.location.search);
	const tvShowsId = params.get('id');

	const getTvShowDetails = await fetchDataFromAPI(`tv/${tvShowsId}`);

	document.querySelector('.tvShows-img img').src = getTvShowDetails.poster_path
		? `${global.imageUrl}${getTvShowDetails.poster_path}`
		: '/img/no-image.jpg';

	document.querySelector('.tvShows-title h2').textContent =
		getTvShowDetails.original_name;

	const ratingEl = document.querySelector('.tvShowDetails h4');
	const star = ratingEl.querySelector('i');
	ratingEl.textContent = ` ${getTvShowDetails.vote_average.toFixed()}/10`;
	ratingEl.prepend(star);

	document.getElementById('tvShows-releaseDate').textContent =
		`Release Date: ${getTvShowDetails.first_air_date}`;

	document.getElementById('tvShowDescription').textContent =
		getTvShowDetails.overview;

	const genre = document.querySelector('.tvShows-genre');
	getTvShowDetails.genres.forEach(({ name }) => {
		const para = document.createElement('p');
		para.textContent = name;
		genre.appendChild(para);
	});

	const tvShowCost = document.querySelectorAll('.tvShows-costs p');

	tvShowCost[0].querySelector('span').textContent = 'Number Of Episodes: ';
	tvShowCost[0].append(`${getTvShowDetails.number_of_episodes}`);

	tvShowCost[1].querySelector('span').textContent = 'Last Aired Show Episode: ';
	tvShowCost[1].append(`${getTvShowDetails.last_episode_to_air.name}`);

	tvShowCost[2].querySelector('span').textContent = 'Status: ';
	tvShowCost[2].append(`${getTvShowDetails.status}`);

	const productionCompanies = document.querySelector(
		'.tvShows-production-company',
	);

	const para = document.createElement('p');
	para.textContent = getTvShowDetails.production_companies
		.map((companies) => companies.name)
		.join(', ');
	productionCompanies.appendChild(para);

	document.getElementById('tvShowsDetails').style.background =
		`linear-gradient(rgba(2, 13, 24, 0.9), rgba(2, 13, 24, 0.93)), url(${global.imageUrl}${getTvShowDetails.backdrop_path}) no-repeat center center/cover`;
}

/* Search Function */
const rdb_movie = document.getElementById('movies');
const rdb_tvShows = document.getElementById('tvShow');
const searchBtn = document.getElementById('Search-btn-main');

if (searchBtn) {
	searchBtn.addEventListener('click', () => {
		const inputValue = document.getElementById('search-main').value.trim();

		let showType;

		const rdb_selection = rdb_movie.checked
			? (showType = 'movie')
			: rdb_tvShows.checked
				? (showType = 'tv')
				: (showType = '');

		window.location.href = `search.html?query=${rdb_selection}&value=${inputValue}`;
	});
}

/* Search Function */
const searchCardContainer = document.querySelector('.search-card-container');

async function showSearchedValues(page = 1) {
	searchCardContainer.innerHTML = '';

	const params = new URLSearchParams(window.location.search);
	const query = params.get('query');
	const value = params.get('value');

	const getSearchResult = await fetchDataFromAPI(
		`search/${query}`,
		`&query=${value}&page=${page}`,
	);

	global.search.page = getSearchResult.page;
	global.search.totalPages = getSearchResult.total_pages;
	global.search.totalResults = getSearchResult.total_results;

	document.getElementById('pageInfo').textContent =
		`Page ${global.search.page} of ${global.search.totalPages}`;

	getSearchResult.results.slice(0, 12).forEach((result) => {
		const card = document.createElement('div');
		card.className = 'card';

		const a = document.createElement('a');
		a.href =
			query === 'movie'
				? `movie-details.html?id=${result.id}`
				: `tv-details.html?id=${result.id}`;

		const img = document.createElement('img');
		img.src = result.poster_path
			? `${global.imageUrl}${result.poster_path}`
			: '/img/no-image.jpg';

		img.alt = query === 'movie' ? result.title : result.original_name;

		a.appendChild(img);
		card.appendChild(a);

		const cardText = document.createElement('div');
		cardText.className = 'card-text';

		const h4 = document.createElement('h4');
		h4.textContent = query === 'movie' ? result.title : result.original_name;
		cardText.appendChild(h4);

		const p = document.createElement('p');
		p.textContent = `Release: ${query === 'movie' ? result.release_date : result.first_air_date}`;
		cardText.appendChild(p);

		card.appendChild(cardText);
		searchCardContainer.appendChild(card);
	});
}

const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('preview');

/* Pagination */
if (nextBtn) {
	nextBtn.addEventListener('click', () => {
		if (global.search.page < global.search.totalPages) {
			showSearchedValues(global.search.page + 1);
		}
	});
}
/* Pagination */
if (prevBtn) {
	prevBtn.addEventListener('click', () => {
		if (global.search.page > 1) {
			showSearchedValues(global.search.page - 1);
		}
	});
}

/* Initialize search results on page load */
document.addEventListener('DOMContentLoaded', () => {
	const params = new URLSearchParams(window.location.search);
	if (params.get('query') && params.get('value')) {
		showSearchedValues(1);
	}
});

const localSearchInput = document.getElementById('searchPage-Input');
const localMovieRadio = document.getElementById('movies-searchPg');
const localTvRadio = document.getElementById('tvShow-searchPg');
const localSearchBtn = document.getElementById('searchPage-btn');

async function fetchLocalSearchResults(page = 1) {
	if (!searchCardContainer) return;

	searchCardContainer.innerHTML = '';

	const data = await fetchDataFromAPI(
		`search/${localSearch.type}`,
		`&query=${localSearch.query}&page=${page}`,
	);

	localSearch.page = data.page;
	localSearch.totalPages = data.total_pages;

	document.getElementById('pageInfo').textContent =
		`Page ${localSearch.page} of ${localSearch.totalPages}`;

	data.results.forEach((item) => {
		const card = document.createElement('div');
		card.className = 'card';

		const a = document.createElement('a');
		a.href =
			localSearch.type === 'movie'
				? `movie-details.html?id=${item.id}`
				: `tv-details.html?id=${item.id}`;

		const img = document.createElement('img');
		img.src = item.poster_path
			? `${global.imageUrl}${item.poster_path}`
			: '/img/no-image.jpg';

		a.appendChild(img);
		card.appendChild(a);

		const cardText = document.createElement('div');
		cardText.className = 'card-text';

		const h4 = document.createElement('h4');
		h4.textContent =
			localSearch.type === 'movie' ? item.title : item.original_name;

		const p = document.createElement('p');
		p.textContent = `Release: ${localSearch.type === 'movie' ? item.release_date : item.first_air_date}`;

		cardText.appendChild(h4);
		cardText.appendChild(p);
		card.appendChild(cardText);

		searchCardContainer.appendChild(card);
	});
}

/* Search Button for Search Input */
if (localSearchBtn) {
	localSearchBtn.addEventListener('click', () => {
		localSearch.query = localSearchInput.value.trim();
		if (!localSearch.query) return;

		localSearch.type = localMovieRadio.checked ? 'movie' : 'tv';
		localSearch.page = 1;

		fetchLocalSearchResults(1);
	});
}

/* Pagination */
if (nextBtn) {
	nextBtn.addEventListener('click', () => {
		if (localSearch.page < localSearch.totalPages) {
			fetchLocalSearchResults(localSearch.page + 1);
		}
	});
}
/* Pagination */
if (prevBtn) {
	prevBtn.addEventListener('click', () => {
		if (localSearch.page > 1) {
			fetchLocalSearchResults(localSearch.page - 1);
		}
	});
}

/* Swiper Function */
const swiperWrapper = document.querySelector('.swiper-wrapper');

async function swiperMovies() {
	const getData = await fetchDataFromAPI('movie/now_playing');
	getData.results.forEach(({ poster_path, vote_average }) => {
		document
			.querySelector('#swiper-main .swiper-wrapper')
			.appendChild(
				Object.assign(document.createElement('div'), {
					className: 'swiper-slide',
				}),
			)
			.appendChild(
				Object.assign(document.createElement('div'), { className: 'image' }),
			)
			.appendChild(
				Object.assign(document.createElement('img'), {
					src: `${global.imageUrl}${poster_path}`,
					alt: 'image',
				}),
			)
			.closest('.swiper-slide')
			.appendChild(
				Object.assign(document.createElement('div'), {
					className: 'icon-container',
				}),
			)
			.appendChild(Object.assign(document.createElement('h4'), {}))
			.appendChild(
				Object.assign(document.createElement('i'), {
					className: 'fas fa-star text-secondary',
				}),
			)
			.parentNode.appendChild(
				document.createTextNode(` ${vote_average.toFixed()}/10`),
			);
	});
	swiper.update();
}
