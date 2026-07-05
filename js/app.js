class CuratedMovieRenderer {
  constructor(containerSelector, movies) {
    this.container = document.querySelector(containerSelector);
    this.movies = Array.isArray(movies) ? movies : [];
  }

  render() {
    if (!this.container) {
      return;
    }

    this.container.replaceChildren();

    if (this.movies.length === 0) {
      this.renderEmptyState();
      return;
    }

    const movieCards = this.movies.map((movie) => this.createMovieCard(movie));
    this.container.append(...movieCards);
  }

  renderEmptyState() {
    const column = document.createElement('div');
    const message = document.createElement('p');

    column.className = 'col-12';
    message.className = 'empty-state mb-0';
    message.textContent = 'No curated movies are available right now.';

    column.append(message);
    this.container.append(column);
  }

  createMovieCard(movie) {
    const column = document.createElement('article');
    const card = document.createElement('div');
    const image = document.createElement('img');
    const body = document.createElement('div');
    const meta = document.createElement('div');
    const title = document.createElement('h3');
    const description = document.createElement('p');
    const reason = document.createElement('p');
    const tags = document.createElement('div');

    column.className = 'col-md-6 col-xl-4';
    card.className = 'card movie-card h-100';
    image.className = 'card-img-top movie-card-image';
    body.className = 'card-body';
    meta.className = 'movie-meta';
    title.className = 'card-title h5';
    description.className = 'card-text movie-description';
    reason.className = 'movie-reason';
    tags.className = 'movie-tags';

    image.src = movie.image;
    image.alt = `Poster for ${movie.title}, released in ${movie.year}`;
    image.loading = 'lazy';
    meta.textContent = `${movie.year} | ${movie.genre} | ${movie.rating}/10`;
    title.textContent = movie.title;
    description.textContent = movie.description;
    reason.textContent = movie.whyRecommended;

    movie.tags.forEach((tag) => {
      const tagElement = document.createElement('span');
      tagElement.textContent = tag;
      tags.append(tagElement);
    });

    body.append(meta, title, description, reason, tags);
    card.append(image, body);
    column.append(card);

    return column;
  }
}

class DiscoverMovieSearch {
  constructor(options) {
    this.form = document.querySelector(options.formSelector);
    this.input = document.querySelector(options.inputSelector);
    this.button = document.querySelector(options.buttonSelector);
    this.status = document.querySelector(options.statusSelector);
    this.grid = document.querySelector(options.gridSelector);
    this.previousButton = document.querySelector(options.previousButtonSelector);
    this.nextButton = document.querySelector(options.nextButtonSelector);
    this.pageInfo = document.querySelector(options.pageInfoSelector);
    this.currentQuery = '';
    this.currentPage = 1;
    this.totalPages = 1;
    this.maxTmdbPages = 500;
  }

  init() {
    if (!this.form || !this.input || !this.button || !this.status || !this.grid || !this.previousButton || !this.nextButton || !this.pageInfo) {
      return;
    }

    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.currentQuery = this.input.value.trim();
      this.currentPage = 1;
      this.searchMovies();
    });

    // Pagination reuses the last submitted search query and asks TMDB for another result page.
    this.previousButton.addEventListener('click', () => {
      if (this.currentPage > 1) {
        this.currentPage -= 1;
        this.searchMovies();
      }
    });

    this.nextButton.addEventListener('click', () => {
      if (this.currentPage < this.totalPages) {
        this.currentPage += 1;
        this.searchMovies();
      }
    });

    this.updatePagination(false);
  }

  async searchMovies() {
    const query = this.currentQuery;

    if (!query) {
      this.showStatus('Enter a movie title to search.', 'error');
      this.updatePagination(false);
      return;
    }

    if (!this.isTmdbReady()) {
      this.showStatus('Movie search scripts are not loaded correctly.', 'error');
      this.grid.replaceChildren();
      this.updatePagination(false);
      return;
    }

    this.setLoading(true);

    try {
      const movieService = new window.MovieService();
      const data = await movieService.searchMovies(query, this.currentPage);
      const movies = Array.isArray(data.results) ? data.results.slice(0, 9) : [];
      this.totalPages = Math.min(data.total_pages || 1, this.maxTmdbPages);

      if (movies.length === 0) {
        this.renderEmptyState(`No movies found for "${query}".`);
        this.showStatus('Search completed with no results.', 'empty');
        this.updatePagination(false);
        return;
      }

      this.renderMovies(movies, movieService);
      this.showStatus(`Showing ${movies.length} result${movies.length === 1 ? '' : 's'} for "${query}".`, 'success');
      this.updatePagination(true);
    } catch (error) {
      this.renderEmptyState('Movie search is unavailable right now.');
      this.showStatus('TMDB search failed. Check the Vercel environment variable or try again later.', 'error');
      this.updatePagination(false);
    } finally {
      this.setLoading(false);
    }
  }

  // The TMDB token is checked server-side in the Vercel API route.
  isTmdbReady() {
    return Boolean(
      window.MovieService &&
      window.ApiClient
    );
  }

  setLoading(isLoading) {
    this.button.disabled = isLoading;
    this.previousButton.disabled = isLoading || this.currentPage <= 1;
    this.nextButton.disabled = isLoading || this.currentPage >= this.totalPages;

    if (isLoading) {
      this.grid.replaceChildren();
      this.showStatus('Searching TMDB movies...', 'loading');
      this.button.textContent = 'Searching Movies...';
      return;
    }

    this.button.textContent = 'Search Movies';
  }

  updatePagination(hasResults) {
    const shouldShowPagination = hasResults && this.totalPages > 1;

    this.previousButton.disabled = !shouldShowPagination || this.currentPage <= 1;
    this.nextButton.disabled = !shouldShowPagination || this.currentPage >= this.totalPages;
    this.pageInfo.textContent = shouldShowPagination ? `Page ${this.currentPage} of ${this.totalPages}` : 'Page 1';
    this.previousButton.parentElement.classList.toggle('is-visible', shouldShowPagination);
  }

  showStatus(message, type) {
    this.status.textContent = message;
    this.status.className = `search-status mt-3 search-status-${type}`;
  }

  renderMovies(movies, movieService) {
    const cards = movies.map((movie) => this.createMovieCard(movie, movieService));
    this.grid.replaceChildren(...cards);
  }

  renderEmptyState(message) {
    const column = document.createElement('div');
    const text = document.createElement('p');

    column.className = 'col-12';
    text.className = 'empty-state mb-0';
    text.textContent = message;

    column.append(text);
    this.grid.replaceChildren(column);
  }

  createMovieCard(movie, movieService) {
    const column = document.createElement('article');
    const card = document.createElement('div');
    const body = document.createElement('div');
    const meta = document.createElement('div');
    const title = document.createElement('h3');
    const description = document.createElement('p');

    column.className = 'col-md-6 col-xl-4';
    card.className = 'card movie-card h-100';
    body.className = 'card-body';
    meta.className = 'movie-meta';
    title.className = 'card-title h5';
    description.className = 'card-text movie-description';

    // Build DOM nodes instead of injecting HTML because TMDB data is external.
    this.appendPoster(card, movie, movieService);
    meta.textContent = `${this.getReleaseYear(movie.release_date)} | Rating ${this.getRating(movie.vote_average)}`;
    title.textContent = movie.title || 'Untitled movie';
    description.textContent = movie.overview || 'No overview is available for this movie.';

    body.append(meta, title, description);
    card.append(body);
    column.append(card);

    return column;
  }

  appendPoster(card, movie, movieService) {
    if (!movie.poster_path) {
      const placeholder = document.createElement('div');
      placeholder.className = 'movie-card-image movie-poster-placeholder';
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', `No poster available for ${movie.title || 'this movie'}`);
      placeholder.textContent = 'No poster available';
      card.append(placeholder);
      return;
    }

    const image = document.createElement('img');
    image.className = 'card-img-top movie-card-image';
    image.src = movieService.getPosterUrl(movie.poster_path);
    image.alt = `Poster for ${movie.title || 'this movie'}${movie.release_date ? `, released in ${this.getReleaseYear(movie.release_date)}` : ''}`;
    image.loading = 'lazy';
    card.append(image);
  }

  getReleaseYear(releaseDate) {
    return releaseDate ? releaseDate.slice(0, 4) : 'Year unknown';
  }

  getRating(rating) {
    return typeof rating === 'number' ? `${rating.toFixed(1)}/10` : 'Not rated';
  }
}

// Implements Antoine Abou Janab's unique requirement: a real-time validated contact form.
class ContactFormValidator {
  constructor(options) {
    this.form = document.querySelector(options.formSelector);
    this.submitButton = document.querySelector(options.submitButtonSelector);
    this.status = document.querySelector(options.statusSelector);
    this.fields = {
      name: this.createField('name', 'nameValidation', this.validateName.bind(this)),
      email: this.createField('email', 'emailValidation', this.validateEmail.bind(this)),
      subject: this.createField('subject', 'subjectValidation', this.validateSubject.bind(this)),
      message: this.createField('message', 'messageValidation', this.validateMessage.bind(this))
    };
  }

  init() {
    if (!this.form || !this.submitButton || !this.status || !this.hasAllFields()) {
      return;
    }

    Object.values(this.fields).forEach((field) => {
      field.input.addEventListener('input', () => {
        this.validateField(field);
        this.updateSubmitState();
        this.clearSuccess();
      });

      field.input.addEventListener('blur', () => {
        this.validateField(field);
        this.updateSubmitState();
      });
    });

    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit();
    });

    this.updateSubmitState();
  }

  createField(inputId, messageId, validator) {
    return {
      input: document.querySelector(`#${inputId}`),
      message: document.querySelector(`#${messageId}`),
      validator
    };
  }

  hasAllFields() {
    return Object.values(this.fields).every((field) => field.input && field.message);
  }

  handleSubmit() {
    this.validateAllFields();
    this.updateSubmitState();

    if (!this.isFormValid()) {
      this.showStatus('Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    this.showStatus('Message ready. This static demo does not send data to a backend.', 'success');
    this.form.reset();
    this.resetFieldStyles();
    this.updateSubmitState();
  }

  validateAllFields() {
    Object.values(this.fields).forEach((field) => {
      this.validateField(field);
    });
  }

  validateField(field) {
    const result = field.validator(field.input.value.trim());

    field.input.classList.toggle('is-valid', result.valid);
    field.input.classList.toggle('is-invalid', !result.valid);
    field.message.textContent = result.message;
    field.message.classList.toggle('is-valid-message', result.valid);
    field.message.classList.toggle('is-invalid-message', !result.valid);

    return result.valid;
  }

  updateSubmitState() {
    this.submitButton.disabled = !this.isFormValid();
  }

  isFormValid() {
    return Object.values(this.fields).every((field) => field.validator(field.input.value.trim()).valid);
  }

  validateName(value) {
    if (value.length === 0) {
      return { valid: false, message: 'Enter your full name.' };
    }

    if (value.length < 3) {
      return { valid: false, message: 'Name must be at least 3 characters.' };
    }

    return { valid: true, message: 'Name looks good.' };
  }

  validateEmail(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.length === 0) {
      return { valid: false, message: 'Enter your email address.' };
    }

    if (!emailPattern.test(value)) {
      return { valid: false, message: 'Use a valid email format, like name@example.com.' };
    }

    return { valid: true, message: 'Email format looks good.' };
  }

  validateSubject(value) {
    if (value.length === 0) {
      return { valid: false, message: 'Enter a subject.' };
    }

    if (value.length < 4) {
      return { valid: false, message: 'Subject must be at least 4 characters.' };
    }

    return { valid: true, message: 'Subject looks good.' };
  }

  validateMessage(value) {
    if (value.length === 0) {
      return { valid: false, message: 'Enter your message.' };
    }

    if (value.length < 15) {
      return { valid: false, message: 'Message must be at least 15 characters.' };
    }

    return { valid: true, message: 'Message is detailed enough.' };
  }

  showStatus(message, type) {
    this.status.textContent = message;
    this.status.className = `contact-alert mt-3 contact-alert-${type}`;
  }

  clearSuccess() {
    if (this.status.classList.contains('contact-alert-success')) {
      this.status.textContent = '';
      this.status.className = 'contact-alert mt-3';
    }
  }

  resetFieldStyles() {
    Object.values(this.fields).forEach((field) => {
      field.input.classList.remove('is-valid', 'is-invalid');
      field.message.textContent = '';
      field.message.classList.remove('is-valid-message', 'is-invalid-message');
    });
  }
}

class CampusGuideApp {
  constructor() {
    this.discoverMovieSearch = new DiscoverMovieSearch({
      formSelector: '#movieSearchForm',
      inputSelector: '#movieSearchInput',
      buttonSelector: '#movieSearchButton',
      statusSelector: '#tmdbStatus',
      gridSelector: '#tmdbMoviesGrid',
      previousButtonSelector: '#previousMoviesPageButton',
      nextButtonSelector: '#nextMoviesPageButton',
      pageInfoSelector: '#moviePageInfo'
    });
    this.contactFormValidator = new ContactFormValidator({
      formSelector: '#contactForm',
      submitButtonSelector: '#contactSubmitButton',
      statusSelector: '#contactStatus'
    });
  }

  init() {
    this.renderCuratedMovies();
    this.discoverMovieSearch.init();
    this.contactFormValidator.init();
  }

  renderCuratedMovies() {
    const renderer = new CuratedMovieRenderer('#curatedMoviesGrid', window.curatedMovies);
    renderer.render();
  }

}

document.addEventListener('DOMContentLoaded', () => {
  const app = new CampusGuideApp();
  app.init();
});
