// components/MovieCard.js
import { useState } from 'react';

const MovieCard = ({ movie, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="movie-card"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="poster-container">
        <img 
          src={movie.poster} 
          alt={movie.title} 
          className="poster"
        />
        {isHovered && (
          <div className="overlay">
            <button className="select-button">Select Movie</button>
          </div>
        )}
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="price">₹{movie.price}</p>
      </div>

      <style jsx>{`
        .movie-card {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .movie-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .poster-container {
          position: relative;
          width: 100%;
          padding-top: 150%;
          overflow: hidden;
        }

        .poster {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .movie-card:hover .poster {
          transform: scale(1.05);
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .movie-card:hover .overlay {
          opacity: 1;
        }

        .select-button {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .select-button:hover {
          background: var(--primary-hover);
          transform: translateY(-2px);
        }

        .movie-info {
          padding: 15px;
        }

        .movie-info h3 {
          margin: 0 0 8px 0;
          font-size: 1rem;
          color: white;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .price {
          color: var(--primary-color);
          font-weight: 600;
          margin: 0;
          font-size: 1.1rem;
        }
      `}</style>
    </div>
  );
};

export default MovieCard;