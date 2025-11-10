import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAnimeById, AnimeFull } from '../services/jikanService';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import StarIcon from './StarIcon';

const DetailPage: React.FC = () => {
  const { animeId } = useParams<{ animeId: string }>();
  const navigate = useNavigate();
  const [anime, setAnime] = useState<AnimeFull | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!animeId) return;
    
    const fetchAnime = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getAnimeById(animeId);
        setAnime(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch anime details.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAnime();
  }, [animeId]);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!anime) return <div className="text-center p-8">Anime not found.</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <button onClick={() => navigate(-1)} className="font-manga mb-6 px-5 py-2 text-md text-white bg-indigo-500 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-300 transform hover:-translate-y-0.5 transition-all duration-200">
        &larr; Back to Search
      </button>

      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-indigo-200 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img src={anime.images.jpg.large_image_url} alt={anime.title} className="w-full rounded-lg shadow-lg" />
          
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-1.5 bg-yellow-200 text-yellow-900 font-bold px-3 py-2 rounded-lg justify-center">
              <StarIcon className="w-5 h-5"/>
              <span>{anime.score ? anime.score.toFixed(2) : 'N/A'}</span>
              <span className="text-xs font-normal">({anime.scored_by?.toLocaleString() || 0} users)</span>
            </div>
            <div className="bg-indigo-100 px-3 py-2 rounded-lg text-indigo-800 text-center">
              <div className="font-semibold">Rank #{anime.rank || 'N/A'}</div>
            </div>
            <div className="bg-indigo-100 px-3 py-2 rounded-lg text-indigo-800 text-center">
              <div className="font-semibold">Popularity #{anime.popularity || 'N/A'}</div>
            </div>
            <div className="bg-indigo-100 px-3 py-2 rounded-lg text-indigo-800 text-center">
              <div className="font-semibold">{anime.members?.toLocaleString() || 0} Members</div>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl text-indigo-900 mb-2">{anime.title_english || anime.title}</h1>
            <h2 className="text-xl text-indigo-500 mb-2">{anime.title}</h2>
            <div className="flex flex-wrap gap-2 text-sm text-indigo-700">
              {anime.type && <span className="font-semibold">{anime.type}</span>}
              {anime.episodes && <span>• {anime.episodes} {anime.episodes === 1 ? 'Episode' : 'Episodes'}</span>}
              {anime.duration && <span>• {anime.duration}</span>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold text-indigo-800">Status:</span>
              <span className="ml-2 text-indigo-600">{anime.status}</span>
            </div>
            <div>
              <span className="font-semibold text-indigo-800">Aired:</span>
              <span className="ml-2 text-indigo-600">{anime.aired?.string || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-indigo-800">Season:</span>
              <span className="ml-2 text-indigo-600">{anime.season && anime.year ? `${anime.season} ${anime.year}` : anime.year || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-indigo-800">Source:</span>
              <span className="ml-2 text-indigo-600">{anime.source || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-indigo-800">Rating:</span>
              <span className="ml-2 text-indigo-600">{anime.rating || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-indigo-800">Favorites:</span>
              <span className="ml-2 text-indigo-600">{anime.favorites?.toLocaleString() || 0}</span>
            </div>
          </div>
          
          {anime.genres && anime.genres.length > 0 && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {anime.genres.map(genre => (
                  <span key={genre.mal_id} className="bg-yellow-200 text-yellow-800 text-xs font-semibold px-2.5 py-1 rounded-full">{genre.name}</span>
                ))}
              </div>
            </div>
          )}

          {anime.themes && anime.themes.length > 0 && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Themes</h3>
              <div className="flex flex-wrap gap-2">
                {anime.themes.map(theme => (
                  <span key={theme.mal_id} className="bg-purple-200 text-purple-800 text-xs font-semibold px-2.5 py-1 rounded-full">{theme.name}</span>
                ))}
              </div>
            </div>
          )}

          {anime.demographics && anime.demographics.length > 0 && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Demographics</h3>
              <div className="flex flex-wrap gap-2">
                {anime.demographics.map(demo => (
                  <span key={demo.mal_id} className="bg-pink-200 text-pink-800 text-xs font-semibold px-2.5 py-1 rounded-full">{demo.name}</span>
                ))}
              </div>
            </div>
          )}

          {anime.studios && anime.studios.length > 0 && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Studios</h3>
              <div className="flex flex-wrap gap-2">
                {anime.studios.map(studio => (
                  <span key={studio.mal_id} className="bg-blue-200 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">{studio.name}</span>
                ))}
              </div>
            </div>
          )}

          {anime.producers && anime.producers.length > 0 && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Producers</h3>
              <div className="flex flex-wrap gap-2">
                {anime.producers.map(producer => (
                  <span key={producer.mal_id} className="bg-green-200 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-full">{producer.name}</span>
                ))}
              </div>
            </div>
          )}
          
          <div>
            <h3 className="font-manga text-lg text-indigo-800 mb-2">Synopsis</h3>
            <p className="text-indigo-800/90 leading-relaxed">{anime.synopsis || 'No synopsis available.'}</p>
          </div>

          {anime.background && (
            <div>
              <h3 className="font-manga text-lg text-indigo-800 mb-2">Background</h3>
              <p className="text-indigo-800/90 leading-relaxed">{anime.background}</p>
            </div>
          )}
        </div>
      </div>
      
      {anime.trailer?.embed_url && (
        <div className="mt-8 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-indigo-200">
          <h2 className="font-manga text-2xl text-indigo-800 mb-4 text-center">Trailer</h2>
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe 
              src={anime.trailer.embed_url}
              title={`${anime.title} Trailer`}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-md"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailPage;
