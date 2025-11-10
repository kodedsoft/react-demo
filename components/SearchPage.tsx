import React, { useState, FormEvent } from 'react';
import { searchAnime, Anime } from '../services/jikanService';
import AnimeCard from './AnimeCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const SearchPage: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Anime[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e: FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setError(null);
        setHasSearched(true);

        try {
            const data = await searchAnime(query);
            setResults(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to fetch search results.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6">
            <header className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl text-indigo-800 drop-shadow-sm">
                    Manga & Anime Search
                </h1>
                <p className="text-lg text-indigo-600 mt-2">
                    Discover your next favorite series!
                </p>
            </header>

            <form onSubmit={handleSearch} className="flex gap-2 mb-8 max-w-lg mx-auto">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., 'Fullmetal Alchemist'"
                    className="w-full p-3 border-2 border-indigo-300 rounded-lg text-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition duration-200"
                />
                <button type="submit" disabled={isLoading} className="font-manga px-6 py-3 text-lg text-white bg-indigo-500 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-300 transform hover:-translate-y-0.5 transition-all duration-200 disabled:bg-gray-400">
                    Search
                </button>
            </form>

            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}

            {!isLoading && hasSearched && results.length === 0 && (
                <div className="text-center text-indigo-500 py-10">
                    <h2 className="text-2xl font-manga">No Results Found</h2>
                    <p>Try searching for something else!</p>
                </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.map(anime => (
                    <AnimeCard key={anime.mal_id} anime={anime} />
                ))}
            </div>
        </div>
    );
};

export default SearchPage;
