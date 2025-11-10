import React from 'react';
import { Link } from 'react-router-dom';
import { Anime } from '../services/jikanService';
import StarIcon from './StarIcon';

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => (
  <Link to={`/anime/${anime.mal_id}`} className="bg-white rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group overflow-hidden border border-indigo-100">
    <div className="relative">
      <img 
        src={anime.images.jpg.large_image_url} 
        alt={anime.title} 
        className="w-full h-72 object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      <h3 className="absolute bottom-2 left-3 font-manga text-white text-lg drop-shadow-md">
        {anime.title_english || anime.title}
      </h3>
      {anime.score && (
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-yellow-300 text-yellow-900 font-bold text-sm px-2 py-1 rounded-full shadow-lg">
          <StarIcon className="w-4 h-4" />
          <span>{anime.score.toFixed(2)}</span>
        </div>
      )}
    </div>
  </Link>
);

export default AnimeCard;
