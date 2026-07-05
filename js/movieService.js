class MovieService {
  constructor(apiClient = new ApiClient()) {
    this.apiClient = apiClient;
  }

  searchMovies(query, page = 1) {
    return this.apiClient.get('/search/movie', {
      query,
      page,
      include_adult: false
    });
  }

  getPosterUrl(posterPath) {
    return this.apiClient.getImageUrl(posterPath);
  }
}

if (typeof window !== 'undefined') {
  window.MovieService = MovieService;
}
