const axios = require('axios');

// ==========================================
// TMDB API CONFIGURATION
// ==========================================

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';


// ==========================================
// 1. SEARCH MOVIES FROM TMDB
// ==========================================

const searchMovies = async (query, retries = 2) => {

    try {

        const response = await axios.get(
            `${TMDB_BASE_URL}/search/movie`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    query: query
                },
                timeout: 15000
            }
        );

        return response.data.results || [];

    } catch (error) {

        console.error('TMDB Search Error:', error.message);

        if (retries > 0) {

            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );

            return searchMovies(query, retries - 1);
        }

        throw error;
    }
};


// ==========================================
// 2. DISCOVER FANTASY MOVIES
// ==========================================

const discoverMovies = async (retries = 2) => {

    try {

        const response = await axios.get(
            `${TMDB_BASE_URL}/discover/movie`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    with_genres: 14,
                    sort_by: 'popularity.desc',
                    page: 1
                },
                timeout: 15000
            }
        );

        return response.data.results || [];

    } catch (error) {

        console.error('TMDB Discover Error:', error.message);

        if (retries > 0) {

            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );

            return discoverMovies(retries - 1);
        }

        throw error;
    }
};


// ==========================================
// 3. SYNONYM GROUPS
// ==========================================

const synonymGroups = {

    wizard: [
        'wizard',
        'magician',
        'sorcerer',
        'mage'
    ],

    magic: [
        'magic',
        'magical',
        'spell',
        'witchcraft',
        'witch',
        'sorcery',
        'enchantment'
    ],

    school: [
        'school',
        'academy',
        'college',
        'boarding'
    ],

    young: [
        'young',
        'teenage',
        'teen',
        'boy',
        'girl',
        'child',
        'children'
    ],

    fantasy: [
        'fantasy',
        'enchanted',
        'mythical',
        'supernatural'
    ],

    adventure: [
        'adventure',
        'journey',
        'quest',
        'exploration'
    ]

};


// ==========================================
// 4. EXPAND KEYWORDS
// ==========================================

const expandKeywords = (keywords) => {

    const expandedKeywords = new Set();

    keywords.forEach(keyword => {

        if (typeof keyword !== 'string') {
            return;
        }

        const word = keyword.toLowerCase();

        expandedKeywords.add(word);

        Object.values(synonymGroups).forEach(group => {

            if (group.includes(word)) {

                group.forEach(synonym =>
                    expandedKeywords.add(synonym)
                );

            }

        });

    });

    return [...expandedKeywords];
};


// ==========================================
// 5. CALCULATE MOVIE RELEVANCE
// ==========================================

const calculateRelevance = (movie, keywords, memory = '') => {

    const title = (movie.title || '').toLowerCase();

    const overview = (movie.overview || '').toLowerCase();

    const completeText = `${title} ${overview}`;

    let score = 0;

    // Expand keywords
    const expandedKeywords = expandKeywords(keywords);


    // --------------------------------------
    // A. KEYWORD MATCHING
    // --------------------------------------

    expandedKeywords.forEach(keyword => {

        const escapedWord = keyword.replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
        );

        const regex = new RegExp(
            `\\b${escapedWord}\\b`,
            'i'
        );

        // Title matches receive a smaller score
        if (regex.test(title)) {
            score += 4;
        }

        // Description matches are more meaningful
        if (regex.test(overview)) {
            score += 5;
        }

    });


    // --------------------------------------
    // B. IMPORTANT STORY CLUES
    // --------------------------------------

    // Detect clues in the movie description,
    // not just the movie title.

    const hasWizard =
        /\b(wizard|wizardry|magician|sorcerer|mage)\b/i.test(overview);

    const hasActualMagic =
        /\b(magic|magical|witchcraft|witch|spell|sorcery|enchantment)\b/i.test(overview);

    const hasSchool =
        /\b(school|academy|college|boarding)\b/i.test(overview);

    const hasYoung =
        /\b(young|teen|teenage|child|children|boy|girl)\b/i.test(overview);


    // Strong match: wizard + magic + school
    if (hasWizard && hasActualMagic && hasSchool) {

        score += 35;

    }

    // Wizard + actual magic
    else if (hasWizard && hasActualMagic) {

        score += 18;

    }

    // Magic + school
    else if (hasActualMagic && hasSchool) {

        score += 8;

    }


    // Young character + school
    if (hasSchool && hasYoung) {

        score += 5;

    }


    // --------------------------------------
    // C. FANTASY GENRE BONUS
    // --------------------------------------

    if ((movie.genre_ids || []).includes(14)) {

        score += 3;

    }


    // --------------------------------------
    // D. ORIGINAL MEMORY MATCHING
    // --------------------------------------

    const ignoredWords = new Set([
        'remember',
        'movie',
        'film',
        'about',
        'that',
        'this',
        'with',
        'from',
        'have',
        'there',
        'their',
        'which',
        'while',
        'after',
        'before',
        'where',
        'when',
        'what'
    ]);

    const memoryWords = memory
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(word =>
            word.length > 3 &&
            !ignoredWords.has(word)
        );

    let memoryMatches = 0;

    memoryWords.forEach(word => {

        const escapedWord = word.replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
        );

        const regex = new RegExp(
            `\\b${escapedWord}\\b`,
            'i'
        );

        if (regex.test(completeText)) {

            memoryMatches++;

        }

    });

    score += memoryMatches * 2;


    return score;
};


// ==========================================
// 6. SEARCH USING MEMORY + KEYWORDS
// ==========================================

const searchMoviesByKeywords = async (
    keywords,
    memory = ''
) => {

    try {

        memory = typeof memory === 'string'
            ? memory
            : '';

        keywords = Array.isArray(keywords)
            ? keywords
            : [];

        if (!memory.trim() && keywords.length === 0) {
            return [];
        }


        // Prepare search queries
        const searchQueries = [
            memory.trim(),
            ...keywords.filter(keyword =>
                typeof keyword === 'string'
            )
        ];

        const uniqueQueries = [
            ...new Set(
                searchQueries.filter(query =>
                    query && query.trim()
                )
            )
        ];

        console.log('Search Queries:', uniqueQueries);


        // Search TMDB
        const searchPromises = uniqueQueries.map(query =>
            searchMovies(query)
        );


        // Detect fantasy clues
        const fantasyClues =
            /wizard|magic|magical|witch|spell|fantasy|sorcerer|enchanted/i;

        if (fantasyClues.test(memory)) {

            console.log('Fantasy clues detected!');

            searchPromises.push(discoverMovies());

        }


        // Fetch results
        const results = await Promise.all(searchPromises);

        const allMovies = results.flat();


        // Remove duplicate movies
        const uniqueMovies = [
            ...new Map(
                allMovies.map(movie => [
                    movie.id,
                    movie
                ])
            ).values()
        ];

        console.log(
            'Unique Movies:',
            uniqueMovies.length
        );


        // Calculate relevance scores
        const rankedMovies = uniqueMovies.map(movie => {

            const relevanceScore = calculateRelevance(
                movie,
                keywords,
                memory
            );

            return {
                ...movie,
                relevanceScore
            };

        });


        // Rank movies
        rankedMovies.sort((a, b) => {

            if (b.relevanceScore !== a.relevanceScore) {

                return b.relevanceScore - a.relevanceScore;

            }

            if (
                (b.vote_average || 0) !==
                (a.vote_average || 0)
            ) {

                return (
                    (b.vote_average || 0) -
                    (a.vote_average || 0)
                );

            }

            return (
                (b.popularity || 0) -
                (a.popularity || 0)
            );

        });


        console.log('Movie ranking completed!');

        return rankedMovies.slice(0, 20);

    } catch (error) {

        console.error(
            'Movie Search Engine Error:',
            error.message
        );

        throw error;
    }
};


// ==========================================
// 7. GET COMPLETE MOVIE DETAILS
// ==========================================

const getMovieDetails = async (movieId, retries = 2) => {

    try {

        const response = await axios.get(
            `${TMDB_BASE_URL}/movie/${movieId}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    append_to_response: 'credits'
                },
                timeout: 20000
            }
        );

        return response.data;

    } catch (error) {

        console.error(
            'Movie Details Error:',
            error.message
        );

        if (retries > 0) {

            await new Promise(resolve =>
                setTimeout(resolve, 1500)
            );

            return getMovieDetails(
                movieId,
                retries - 1
            );

        }

        throw error;
    }
};


// ==========================================
// 8. GET SIMILAR MOVIES
// ==========================================

const getSimilarMovies = async (movieId) => {

    try {

        const response = await axios.get(
            `${TMDB_BASE_URL}/movie/${movieId}/similar`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    page: 1
                },
                timeout: 20000
            }
        );

        return response.data.results || [];

    } catch (error) {

        console.error(
            'Similar Movies Error:',
            error.message
        );

        throw error;
    }
};


// ==========================================
// 9. EXPORT FUNCTIONS
// ==========================================

module.exports = {
    searchMovies,
    discoverMovies,
    expandKeywords,
    calculateRelevance,
    searchMoviesByKeywords,
    getMovieDetails,
    getSimilarMovies
};