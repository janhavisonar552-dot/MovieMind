// Common words that are not useful for movie searching
const stopWords = new Set([
    'a', 'an', 'the', 'is', 'was', 'were',
    'am', 'are', 'and', 'or', 'but', 'in',
    'on', 'at', 'to', 'of', 'for', 'with',
    'he', 'she', 'they', 'his', 'her',
    'their', 'who', 'where', 'when', 'which',
    'that', 'this', 'it', 'as', 'by', 'from',
    'i', 'me', 'my', 'we', 'our', 'you',
    'remember', 'movie', 'film', 'about',
    'there', 'then', 'than', 'very', 'really',
    'have', 'has', 'had', 'do', 'does', 'did',
    'can', 'could', 'would', 'should', 'will',
    'what', 'some', 'something', 'someone',
    'into', 'also', 'just', 'like', 'one',
    'once', 'after', 'before', 'while'
]);

// Extract important keywords from movie memory
const extractKeywords = (memory) => {

    if (!memory || typeof memory !== 'string') {
        return [];
    }

    // Convert text to lowercase and clean it
    const words = memory
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);

    // Remove unnecessary words
    const filteredWords = words.filter((word) => {

        if (stopWords.has(word)) {
            return false;
        }

        if (word.length < 3 && !/^\d{4}$/.test(word)) {
            return false;
        }

        return true;

    });

    // Remove duplicate words
    const uniqueKeywords = [...new Set(filteredWords)];

    // Prioritize descriptive keywords
    const rankedKeywords = uniqueKeywords.sort((a, b) => {

        return b.length - a.length;

    });

    // Return maximum 8 useful keywords
    return rankedKeywords.slice(0, 8);

};


// Export function
module.exports = {
    extractKeywords
};