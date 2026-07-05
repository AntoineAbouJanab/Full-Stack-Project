module.exports = async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const token = process.env.TMDB_READ_ACCESS_TOKEN;

  if (!token) {
    response.status(500).json({ error: 'TMDB token is not configured.' });
    return;
  }

  const requestUrl = new URL(request.url, `https://${request.headers.host || 'localhost'}`);
  const query = requestUrl.searchParams.get('query');
  const page = requestUrl.searchParams.get('page') || '1';
  const includeAdult = requestUrl.searchParams.get('include_adult') || 'false';

  if (!query) {
    response.status(400).json({ error: 'Movie search query is required.' });
    return;
  }

  const tmdbUrl = new URL('https://api.themoviedb.org/3/search/movie');
  tmdbUrl.searchParams.set('query', query);
  tmdbUrl.searchParams.set('page', page);
  tmdbUrl.searchParams.set('include_adult', includeAdult);

  try {
    const tmdbResponse = await fetch(tmdbUrl, {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    const data = await tmdbResponse.json();

    response.status(tmdbResponse.status).json(data);
  } catch (error) {
    response.status(500).json({ error: 'TMDB request failed.' });
  }
};
