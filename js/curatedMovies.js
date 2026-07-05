const curatedMovies = [
  {
    id: 'shawshank-redemption',
    title: 'The Shawshank Redemption',
    year: 1994,
    genre: 'Drama',
    rating: 9.3,
    image: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    description: 'A banker convicted of murder builds an unlikely friendship inside Shawshank prison while quietly refusing to let the institution define him.',
    whyRecommended: 'A strong choice for viewers who want an emotional, character-driven story about patience, hope, and personal dignity.',
    tags: ['prison drama', 'friendship', 'hope', 'classic']
  },
  {
    id: 'the-godfather',
    title: 'The Godfather',
    year: 1972,
    genre: 'Crime Drama',
    rating: 9.2,
    image: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    description: 'The aging head of a powerful crime family transfers influence to his reluctant son as loyalty, violence, and family duty collide.',
    whyRecommended: 'Essential viewing for its layered performances, patient pacing, and lasting influence on crime storytelling.',
    tags: ['mafia', 'family', 'power', 'classic']
  },
  {
    id: 'the-dark-knight',
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Action Crime',
    rating: 9.0,
    image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    description: 'Batman faces a chaotic criminal mastermind who pushes Gotham City, its leaders, and its hero toward moral collapse.',
    whyRecommended: 'Recommended for its tense action, sharp villain writing, and unusually serious approach to superhero conflict.',
    tags: ['superhero', 'crime', 'thriller', 'moral conflict']
  },
  {
    id: 'pulp-fiction',
    title: 'Pulp Fiction',
    year: 1994,
    genre: 'Crime',
    rating: 8.9,
    image: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    description: 'Intersecting stories of criminals, boxers, and fixers unfold through nonlinear scenes filled with sharp dialogue and sudden violence.',
    whyRecommended: 'A useful pick for studying structure, tone, and how memorable dialogue can shape an entire film.',
    tags: ['nonlinear', 'crime', 'dialogue', 'cult favorite']
  },
  {
    id: 'spirited-away',
    title: 'Spirited Away',
    year: 2001,
    genre: 'Animation Fantasy',
    rating: 8.6,
    image: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    description: 'A young girl enters a mysterious spirit world and must find courage, discipline, and compassion to rescue her parents.',
    whyRecommended: 'Ideal for viewers who want imaginative worldbuilding, expressive animation, and a coming-of-age story with emotional depth.',
    tags: ['animation', 'fantasy', 'coming of age', 'Studio Ghibli']
  },
  {
    id: 'parasite',
    title: 'Parasite',
    year: 2019,
    genre: 'Thriller Drama',
    rating: 8.5,
    image: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    description: 'A struggling family becomes entangled with a wealthy household, turning social ambition into a tense and unpredictable spiral.',
    whyRecommended: 'Recommended for its precise direction, dark humor, and sharp commentary on class and inequality.',
    tags: ['class conflict', 'thriller', 'dark comedy', 'Korean cinema']
  },
  {
    id: 'inception',
    title: 'Inception',
    year: 2010,
    genre: 'Science Fiction',
    rating: 8.8,
    image: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    description: 'A thief who extracts secrets through shared dreams accepts a dangerous job that requires planting an idea instead.',
    whyRecommended: 'A strong recommendation for fans of high-concept science fiction, puzzle-like plotting, and large-scale action.',
    tags: ['dreams', 'heist', 'sci-fi', 'mind-bending']
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    year: 2014,
    genre: 'Science Fiction Drama',
    rating: 8.7,
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    description: 'As Earth becomes increasingly unlivable, a pilot joins a mission through space to search for a future home for humanity.',
    whyRecommended: 'Best for viewers who enjoy emotional science fiction with ambitious visuals and big questions about time, survival, and family.',
    tags: ['space', 'family', 'survival', 'epic']
  },
  {
    id: 'the-matrix',
    title: 'The Matrix',
    year: 1999,
    genre: 'Science Fiction Action',
    rating: 8.7,
    image: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    description: 'A computer hacker discovers that reality is a simulated system and joins a rebellion against the machines controlling it.',
    whyRecommended: 'Recommended for its influential action design, cyberpunk style, and accessible philosophical ideas.',
    tags: ['cyberpunk', 'action', 'simulation', 'philosophy']
  },
  {
    id: 'mad-max-fury-road',
    title: 'Mad Max: Fury Road',
    year: 2015,
    genre: 'Action',
    rating: 8.1,
    image: 'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg',
    description: 'In a desert wasteland, Furiosa and Max fight across brutal roads to escape a tyrant and protect a group of women seeking freedom.',
    whyRecommended: 'A top pick for practical action, visual storytelling, and relentless momentum with minimal exposition.',
    tags: ['post-apocalyptic', 'chase', 'action', 'survival']
  },
  {
    id: 'arrival',
    title: 'Arrival',
    year: 2016,
    genre: 'Science Fiction Drama',
    rating: 7.9,
    image: 'https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
    description: 'A linguist is recruited to communicate with mysterious alien visitors before fear and political pressure trigger disaster.',
    whyRecommended: 'Recommended for thoughtful viewers who prefer reflective science fiction focused on language, memory, and human choice.',
    tags: ['aliens', 'language', 'drama', 'thoughtful sci-fi']
  },
  {
    id: 'the-grand-budapest-hotel',
    title: 'The Grand Budapest Hotel',
    year: 2014,
    genre: 'Comedy Drama',
    rating: 8.1,
    image: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    description: 'A devoted hotel concierge and his young lobby boy become caught in a stylish adventure involving inheritance, theft, and loyalty.',
    whyRecommended: 'A good recommendation for anyone who enjoys meticulous production design, dry humor, and fast-paced visual comedy.',
    tags: ['comedy', 'style', 'adventure', 'ensemble']
  },
  {
    id: 'everything-everywhere-all-at-once',
    title: 'Everything Everywhere All at Once',
    year: 2022,
    genre: 'Science Fiction Comedy',
    rating: 7.8,
    image: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    description: 'An overwhelmed laundromat owner is pulled into a multiverse crisis that forces her to confront regret, family, and identity.',
    whyRecommended: 'Recommended for viewers who want inventive editing, emotional chaos, absurd humor, and a sincere family story.',
    tags: ['multiverse', 'family', 'comedy', 'action']
  },
  {
    id: 'get-out',
    title: 'Get Out',
    year: 2017,
    genre: 'Horror Thriller',
    rating: 7.8,
    image: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg',
    description: 'A young Black man visits his girlfriend\'s family estate and gradually realizes that their polite behavior hides something terrifying.',
    whyRecommended: 'A strong pick for its tight suspense, social commentary, and careful control of discomfort from the first scene onward.',
    tags: ['horror', 'satire', 'suspense', 'social commentary']
  },
  {
    id: 'lady-bird',
    title: 'Lady Bird',
    year: 2017,
    genre: 'Coming-of-Age Drama',
    rating: 7.4,
    image: 'https://image.tmdb.org/t/p/w500/iySFtKLrWvVzXzlFj7x1zalxi5G.jpg',
    description: 'A restless Sacramento teenager navigates senior year, friendships, first love, college hopes, and a complicated bond with her mother.',
    whyRecommended: 'Recommended for its honest humor, specific sense of place, and grounded portrait of growing up.',
    tags: ['coming of age', 'family', 'school', 'independent film']
  }
];

if (typeof window !== 'undefined') {
  window.curatedMovies = curatedMovies;
}
