const OpenAI = require('openai');

// Connect to OpenAI
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Analyse movie memories
const analyseMovieMemory = async (memory) => {

    try {
        const response = await client.responses.create({
            model: "gpt-6.1-terra",
            instructions: `
                You are MovieMind, an intelligent movie memory assistant.

                Analyse the user's incomplete movie memory.
                Extract useful movie search keywords.

                Return:
                1. Main keywords
                2. Possible movie title clues
                3. Scene or character clues

                Keep the response concise.
            `,
            input: memory
        });

        return response.output_text;

    } catch (error) {
        console.error('OpenAI Error:', error.message);
        throw error;
    }
};

module.exports = { analyseMovieMemory };