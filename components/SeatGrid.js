// components/SeatGrid.js
import { useEffect, useState } from 'react';

const SeatGrid = ({ rows = 6, cols = 8, reserved = [], selected = [], onSeatClick }) => {
  const [seats, setSeats] = useState([]);

  // Initialize seats
  useEffect(() => {
    const totalSeats = rows * cols;
    const seatsArray = Array.from({ length: totalSeats }, (_, i) => i);
    setSeats(seatsArray);
  }, [rows, cols]);

  const isReserved = (seat) => reserved.includes(seat);
  const isSelected = (seat) => selected.includes(seat);

  const handleSeatClick = (seat) => {
    if (isReserved(seat)) return;
    onSeatClick(seat);
  };

  // Create a grid layout with proper spacing
  const getSeatStyle = (index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    
    return {
      gridRow: row + 1,
      gridColumn: col + 1,
    };
  };

  return (
    <div className="seat-grid">
      <div 
        className="seats-container"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: '8px',
          margin: '0 auto',
          maxWidth: '100%',
        }}
      >
        {seats.map((seat) => {
          const reserved = isReserved(seat);
          const selected = isSelected(seat);
          
          return (
            <div
              key={seat}
              className={`seat ${reserved ? 'reserved' : selected ? 'selected' : 'available'}`}
              onClick={() => handleSeatClick(seat)}
              style={getSeatStyle(seat)}
            >
              {seat + 1}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .seat {
          width: 100%;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.7rem;
          font-weight: 500;
          transition: all 0.2s;
          user-select: none;
        }

        .seat.available {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .seat.available:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: scale(1.05);
        }

        .seat.selected {
          background: var(--primary-color);
          border: 1px solid var(--primary-hover);
          transform: scale(1.05);
        }

        .seat.reserved {
          background: rgba(255, 255, 255, 0.05);
          border: 1px dashed rgba(255, 255, 255, 0.1);
          cursor: not-allowed;
          opacity: 0.5;
        }

        .seats-container {
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }
      `}</style>
    </div>
  );
};

export default SeatGrid;