import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import MovieCard from '../components/MovieCard';
import SeatGrid from '../components/SeatGrid';

const MOVIES = [
  { id: '1', title: 'Tourist Family', price: 180, poster: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/tourist-family-et00423890-1743657022.jpg', synopsis: 'A quirky Sri Lankan family seeking a fresh start in India.' },
  { id: '2', title: 'Kantha', price: 200, poster: 'https://tse2.mm.bing.net/th/id/OIP.wG4tTV9Uz1dmcHAQ7DbgGgHaJQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3', synopsis: 'Set in 1950s Madras, intertwining lives against social transformation.' },
  { id: '3', title: 'Dude', price: 160, poster: 'https://media.themoviedb.org/t/p/w500/bfsfrUzyIiGz3i4MMpcuvDGNEaZ.jpg', synopsis: 'Childhood friends Agan and Kural face romantic troubles.' },
  { id: '4', title: 'Dragon', price: 190, poster: 'https://fr.web.img3.acsta.net/img/11/02/1102df4b9e869d3eb9b55eed63b161ba.jpg', synopsis: 'A troubled student enters the world of financial fraud.' },
  { id: '5', title: 'Veera Dheera Sooran (Part 2)', price: 210, poster: 'https://image.tmdb.org/t/p/original/7xOJ8LUgic5DvoOuEBPEQiYHW14.jpg', synopsis: 'Continuation of Kaali the provision store owner\'s story.' },
  { id: '6', title: 'Thiru.Manickam', price: 170, poster: 'https://images.justwatch.com/poster/322814862/s718/thiru-manickam.jpg', synopsis: 'A man overcomes opposition to live life on his terms.' },
  { id: '7', title: 'Bison: Kaalamaadan', price: 200, poster: 'https://static.moviecrow.com/gallery/20251022/251736-Bison%20Kaalamaadan%20Mari%20Selvaraj%20Dhruv%20Vikram%20Manathi%20P%20Ganesan%20Superstar%20Rajinikanth%20Pa%20Ranjith.jpg', synopsis: 'A young man fights to overcome violence in his village.' },
  { id: '8', title: 'Madharasi', price: 180, poster: 'https://static.toiimg.com/photo/msid-121135354/121135354.jpg?254354', synopsis: 'A man with a tragic past joins an operation to stop weapon distribution.' },
  { id: '9', title: 'Idly Kadai', price: 150, poster: 'https://static.moviecrow.com/gallery/20250113/240164-idly2.jpg', synopsis: 'A rural man moves to Dubai and eventually returns home.' },
  { id: '10', title: 'Thuppakki', price: 180, poster: 'https://www.cinema.com.my/images/movies/2012/7thuppakki00_450.jpg', synopsis: 'An army captain is on a mission to track down and destroy a terrorist gang and deactivate the sleeper cells under its command.' },
  { id: '11', title: 'Ghilli', price: 220, poster: 'https://wallpaperaccess.com/full/8853360.jpg', synopsis: 'Velu, an aspiring kabaddi player, goes to Madurai to participate in a regional match, where he rescues Dhanalakshmi from Muthupandi, a powerful man keen on marrying the girl against her will.' },
  { id: '12', title: 'Mersal', price: 150, poster: 'https://pbs.twimg.com/media/Ea2GQvNXgAANtSL.jpg', synopsis: 'A police officer arrests a doctor for crimes targeting medical professionals but later finds the real culprit in a tale of revenge, corruption and magic.' },
  { id: '13', title: 'Sarkar', price: 280, poster: 'https://popcornusa.s3.amazonaws.com/movies/650/10140-14022-Sarkarjpg', synopsis: 'An NRI businessman learns his vote has been cast by someone else and decides to investigate the matter, eventually finding himself pitted against two corrupt politicians.' },
  { id: '14', title: 'Shahjahan', price: 210, poster: 'https://i.pinimg.com/originals/47/dc/88/47dc8893056718baf7b3255c198f89e5.jpg', synopsis: 'Ashok is the guy people turn to for love advice. He helps Raja succeed in wooing the girl he loves, only to realise later that the she is none other than Uma, the girl he himself is in love with.' },
  { id: '15', title: 'Theri', price: 220, poster: 'https://img.airtel.tv/unsafe/fit-in/500x0/filters:format(webp)/https://xstreamcp-assets-msp.streamready.in/assets/SUNNXT/MOVIE/661fb687b2913253606f0a7b/images/SQUARE/SQUARE_OifD78PRb_Theri-1080x1080.jpg?o=production', synopsis: 'When his daughter life is endangered by a local gang, Joseph Kuruvilla will do whatever it takes to stop them. However, at the same time, his dangerous past slowly resurfaces.' }
];

// Mock data for cities and theaters
const CITIES_BY_STATE = {
  'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Udupi'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli'],
  'Delhi': ['New Delhi', 'Noida', 'Gurgaon', 'Faridabad', 'Ghaziabad'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam']
};

const THEATERS_BY_CITY = {
  // Karnataka
  'Bangalore': ['PVR: Forum Mall', 'INOX: Garuda Mall', 'Cinepolis: Mantri Square', 'Cinepolis: Royal Meenakshi Mall', 'PVR: Orion Mall'],
  'Mysore': ['PVR: Forum Centre City Mall', 'Mukunda Theatre', 'Lakshmi Theatre', 'Samyuktha 70MM', 'Kapali Theatre'],
  'Mangalore': ['PVR: City Centre', 'Cinepolis: Forum Fiza Mall', 'Big Cinemas', 'PVR: Bharath Mall', 'PVR: City Centre 2'],
  'Hubli': ['Big Cinemas: Oasis Mall', 'PVR: Lido Mall', 'Big Cinemas: Mantri Mall', 'Krishna Theatre', 'Venkatesh Theatre'],
  'Udupi': ['PVR: Diana', 'Sujaya Theatre', 'Sri Krishna Theatre', 'Rajangana', 'PVR: Diana 2'],
  
  // Maharashtra
  'Mumbai': ['PVR: Phoenix Marketcity', 'INOX: R-City', 'Carnival Cinemas', 'PVR: Infiniti Mall', 'Cinepolis: Viviana Mall'],
  'Pune': ['PVR: Pavillion Mall', 'INOX: Camp', 'Cinepolis: Westend Mall', 'CityPride: Kothrud', 'E-Square'],
  'Nagpur': ['PVR: Empress Mall', 'Cinemax: Eternity Mall', 'INOX: Jaswant Tuli Mall', 'PVR: Shalimar', 'Cinepolis: VR Mall'],
  'Nashik': ['Cinemax: City Centre Mall', 'PVR: The Westend Mall', 'INOX: City Centre', 'PVR: Rajshri', 'Cinepolis: Nashik'],
  'Aurangabad': ['PVR: Prozone Mall', 'Cinemax: Prozone Mall', 'Mangal Karyalaya', 'PVR: Prozone 2', 'Shivaji Talkies'],
  
  // Tamil Nadu
  'Chennai': ['Sathyam Cinemas', 'PVR: VR Mall', 'AGS Cinemas', 'Devi Cineplex', 'Escape Cinemas'],
  'Coimbatore': ['INOX: Prozone Mall', 'PVR: Brookefields Mall', 'Cinepolis: Fun Republic', 'INOX: Prozone 2', 'Karpagam Theatre'],
  'Madurai': ['INOX: Vishaal De Mall', 'PVR: Vishaal De Mall', 'Kalaignar Theatre', 'Santhi Theatre', 'PVR: Vishaal De Mall 2'],
  'Salem': ['INOX: Reliance Mall', 'PVR: Reliance Mall', 'Shree Devi Theatre', 'PVR: Reliance 2', 'Gowri Theatre'],
  'Tiruchirappalli': ['INOX: HiLite Mall', 'PVR: HiLite Mall', 'Sangam Theatre', 'Kalaignar Theatre', 'PVR: HiLite 2'],
  
  // Delhi/NCR
  'New Delhi': ['PVR: Select Citywalk', 'INOX: Ambience Mall', 'Cinepolis: Pacific Mall', 'PVR: V3S Mall', 'M2K Cinemas'],
  'Noida': ['PVR: Logix City Centre', 'Wave Cinemas: The GIP Mall', 'Cinepolis: The GIP Mall', 'PVR: Spice World Mall', 'PVR: Logix 2'],
  'Gurgaon': ['PVR: Ambience Mall', 'INOX: MGF Metropolitan', 'Cinepolis: SRS Mall', 'PVR: Cyber Hub', 'PVR: Ambience 2'],
  'Faridabad': ['PVR: Crown Interiorz Mall', 'Cinepolis: SRS Mall', 'INOX: Crown Interiorz', 'PVR: Crown 2', 'PVR: Crown 3'],
  'Ghaziabad': ['PVR: Pacific Mall', 'Cinepolis: Pacific Mall', 'PVR: Pacific 2', 'PVR: Pacific 3', 'PVR: Pacific 4'],
  
  // Telangana
  'Hyderabad': ['PVR: Inorbit Mall', 'AMB Cinemas', 'PVR: Forum Sujana Mall', 'Cinepolis: Sudha Complex', 'PVR: Next Galleria Mall'],
  'Warangal': ['PVR: MPM Mall', 'Kaveri Theatre', 'PVR: MPM 2', 'Srinivasa Theatre', 'PVR: MPM 3'],
  'Nizamabad': ['PVR: Nizamabad', 'Sangeet Theatre', 'PVR: Nizamabad 2', 'PVR: Nizamabad 3', 'PVR: Nizamabad 4'],
  'Karimnagar': ['PVR: Karimnagar', 'Sri Venkateswara Theatre', 'PVR: Karimnagar 2', 'PVR: Karimnagar 3', 'PVR: Karimnagar 4'],
  'Khammam': ['PVR: Khammam', 'Sai Baba Theatre', 'PVR: Khammam 2', 'PVR: Khammam 3', 'PVR: Khammam 4']
};

export default function Home() {
  const router = useRouter();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [reservedMap, setReservedMap] = useState({});
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState('movies');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedTheater, setSelectedTheater] = useState('');
  const [cities, setCities] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const rows = 6, cols = 8;

  // Calculate total cost
  const totalCost = selectedSeats.length * (selectedMovie?.price || 0);

  // Check authentication and load saved state
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('bms_user') || 'null');
    const savedState = localStorage.getItem('user_state');
    
    if (!userData) {
      router.push('/login');
    } else {
      setUser(userData);
      if (savedState) {
        setSelectedState(savedState);
        setCities(CITIES_BY_STATE[savedState] || []);
      }
      setIsLoading(false);
    }
  }, [router]);

  // Handle movie selection
  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
    setSelectedSeats([]);
    setView('seats');
  };

  // Handle back to movies
  const handleBackToMovies = () => {
    setSelectedMovie(null);
    setSelectedSeats([]);
    setView('movies');
  };

  // Handle seat selection
  const handleSeatSelect = (seat) => {
    setSelectedSeats(prev => {
      if (prev.includes(seat)) {
        return prev.filter(s => s !== seat);
      } else {
        return [...prev, seat];
      }
    });
  };

  // Handle city selection
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setSelectedTheater('');
    setTheaters(THEATERS_BY_CITY[city] || []);
  };

  // Handle theater selection
  const handleTheaterSelect = (theater) => {
    setSelectedTheater(theater);
  };

  // Handle booking
  const handleBook = () => {
    if (!selectedSeats.length) {
      alert('Please select at least one seat');
      return;
    }

    if (!selectedTheater) {
      alert('Please select a theater');
      return;
    }

    // Update reserved seats
    const updatedReservedMap = { ...reservedMap };
    updatedReservedMap[selectedMovie.id] = [
      ...(updatedReservedMap[selectedMovie.id] || []),
      ...selectedSeats
    ];
    setReservedMap(updatedReservedMap);

    // Show success message
    alert(`Successfully booked ${selectedSeats.length} seat(s) for ${selectedMovie.title} at ${selectedTheater} for ₹${totalCost}`);
    
    // Reset selection
    setSelectedSeats([]);
    setView('movies');
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="page">
      <Head>
        <title>BookMyShow - Book Movie Tickets Online</title>
      </Head>

      <header className="hero">
        <div className="header-content">
          <div>
            <h1>BookMyShow</h1>
            {view === 'movies' ? (
              <p>Select a movie to book tickets</p>
            ) : (
              <button onClick={handleBackToMovies} className="back-button">
                ← Back to Movies
              </button>
            )}
          </div>
          <div className="user-section">
            <span className="welcome">Welcome, {user?.name || 'User'}</span>
            <div className="location-info">
              {selectedState && <span className="location-tag">{selectedState}</span>}
              {selectedCity && <span className="location-tag">{selectedCity}</span>}
            </div>
            <button 
              onClick={() => {
                localStorage.removeItem('bms_user');
                router.push('/login');
              }} 
              className="logout-button"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {view === 'movies' ? (
          <div className="movies-container">
            <h2>Now Showing</h2>
            <div className="movies-grid">
              {MOVIES.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onSelect={() => handleMovieSelect(movie)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="booking-container">
            <div className="movie-details">
              <h2>{selectedMovie.title}</h2>
              <div className="poster-container">
                <img 
                  src={selectedMovie.poster} 
                  alt={selectedMovie.title} 
                  className="movie-poster"
                />
              </div>
              <p className="synopsis">{selectedMovie.synopsis}</p>
              <p className="price">Price per seat: ₹{selectedMovie.price}</p>
            </div>

            <div className="seat-selection">
              <div className="location-selection">
                <div className="selection-step">
                  <span className="step-number">1</span>
                  <div className="step-content">
                    <label>State</label>
                    <div className="selected-option">{selectedState}</div>
                  </div>
                </div>
                
                <div className="selection-step">
                  <span className="step-number">2</span>
                  <div className="step-content">
                    <label>City</label>
                    <div className="options-grid">
                      {cities.map(city => (
                        <button
                          key={city}
                          className={`option-button ${selectedCity === city ? 'selected' : ''}`}
                          onClick={() => handleCitySelect(city)}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                {selectedCity && (
                  <div className="selection-step">
                    <span className="step-number">3</span>
                    <div className="step-content">
                      <label>Theater</label>
                      <div className="options-grid">
                        {theaters.map(theater => (
                          <button
                            key={theater}
                            className={`option-button ${selectedTheater === theater ? 'selected' : ''}`}
                            onClick={() => handleTheaterSelect(theater)}
                          >
                            {theater}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {selectedTheater && (
                <>
                  <div className="screen">SCREEN</div>
                  
                  <SeatGrid
                    rows={rows}
                    cols={cols}
                    reserved={reservedMap[selectedMovie.id] || []}
                    selected={selectedSeats}
                    onSeatClick={handleSeatSelect}
                  />

                  <div className="seat-legend">
                    <div className="legend-item">
                      <div className="seat available"></div>
                      <span>Available</span>
                    </div>
                    <div className="legend-item">
                      <div className="seat selected"></div>
                      <span>Selected</span>
                    </div>
                    <div className="legend-item">
                      <div className="seat reserved"></div>
                      <span>Booked</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <div className="summary-details">
                <div className="detail-row">
                  <span>Movie:</span>
                  <span>{selectedMovie.title}</span>
                </div>
                {selectedTheater && (
                  <>
                    <div className="detail-row">
                      <span>Theater:</span>
                      <span>{selectedTheater}</span>
                    </div>
                    <div className="detail-row">
                      <span>Location:</span>
                      <span>{selectedCity}, {selectedState}</span>
                    </div>
                  </>
                )}
                <div className="detail-row">
                  <span>Selected Seats:</span>
                  <span>{selectedSeats.length} x ₹{selectedMovie.price}</span>
                </div>
                <div className="detail-row total">
                  <span>Total Amount:</span>
                  <span>₹{totalCost}</span>
                </div>
              </div>
              <button 
                className="book-button" 
                onClick={handleBook}
                disabled={!selectedSeats.length || !selectedTheater}
              >
                {selectedTheater 
                  ? `Book Now (₹${totalCost})` 
                  : 'Select a Theater'}
              </button>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          width: 100%;
        }

        .back-button {
          background: none;
          border: none;
          color: var(--muted);
          font-size: 0.95rem;
          cursor: pointer;
          padding: 5px 0;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .back-button:hover {
          color: var(--primary-color);
        }

        .user-section {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .location-info {
          display: flex;
          gap: 8px;
        }

        .location-tag {
          background: rgba(248, 68, 100, 0.2);
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 0.85rem;
          color: #fff;
          border: 1px solid rgba(248, 68, 100, 0.5);
          font-weight: 500;
          white-space: nowrap;
          transition: all 0.2s;
        }
        
        .location-tag:hover {
          background: rgba(248, 68, 100, 0.3);
          transform: translateY(-1px);
        }

        .welcome {
          color: var(--muted);
          font-size: 0.95rem;
        }

        .logout-button {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .logout-button:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .movies-container {
          margin-top: 20px;
        }

        .movies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .booking-container {
          display: grid;
          grid-template-columns: 250px 1fr 250px;
          gap: 30px;
          margin-top: 20px;
          width: 100%;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
          padding: 0 20px;
          align-items: flex-start;
        }

        .movie-details {
          background: rgba(255, 255, 255, 0.03);
          padding: 20px;
          border-radius: 8px;
          height: fit-content;
          position: sticky;
          top: 20px;
          text-align: center;
          max-width: 100%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .movie-details p.synopsis {
          margin: 15px 0;
          color: var(--muted);
          font-size: 0.9rem;
          line-height: 1.5;
          max-height: 150px;
          overflow-y: auto;
          padding: 0 5px;
          text-align: left;
        }

        .poster-container {
          width: 100%;
          max-width: 200px;
          height: 300px;
          margin: 0 auto 15px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          background: rgba(0, 0, 0, 0.1);
        }
        
        .movie-poster {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .seat-selection {
          background: rgba(0, 0, 0, 0.2);
          padding: 25px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          margin: 0;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .location-selection {
          width: 100%;
          margin-bottom: 20px;
        }

        .selection-step {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          align-items: flex-start;
        }

        .step-number {
          background: #f84464;
          color: white;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: bold;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .step-content {
          flex: 1;
        }

        .step-content label {
          display: block;
          color: #aaa;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .selected-option {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.75rem 1rem;
          border-radius: 6px;
          color: white;
          font-weight: 500;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .option-button {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ddd;
          padding: 0.75rem 1rem;
          border-radius: 6px;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
        }

        .option-button:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .option-button.selected {
          background: rgba(248, 68, 100, 0.2);
          border-color: #f84464;
          color: white;
        }

        .screen {
          text-align: center;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          padding: 15px;
          margin: 20px 0 40px;
          border-radius: 4px;
          font-size: 1rem;
          color: #fff;
          letter-spacing: 4px;
          width: 100%;
          max-width: 600px;
          text-transform: uppercase;
          font-weight: 500;
          position: relative;
        }
        
        .screen:before,
        .screen:after {
          content: '';
          position: absolute;
          top: 50%;
          width: 40px;
          height: 1px;
          background: rgba(255,255,255,0.3);
        }
        
        .screen:before {
          left: 0;
        }
        
        .screen:after {
          right: 0;
        }

        .seat-legend {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          width: 100%;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--muted);
        }

        .seat {
          width: 24px;
          height: 24px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          cursor: pointer;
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
        }

        .seat.reserved {
          background: rgba(255, 255, 255, 0.05);
          border: 1px dashed rgba(255, 255, 255, 0.1);
          cursor: not-allowed;
          opacity: 0.7;
        }

        .booking-summary {
          background: rgba(255, 255, 255, 0.03);
          padding: 20px;
          border-radius: 8px;
          height: fit-content;
          position: sticky;
          top: 20px;
          text-align: left;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .booking-summary h3 {
          margin-top: 0;
          margin-bottom: 20px;
          color: white;
          font-size: 1.2rem;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .summary-details {
          margin-bottom: 20px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 0.95rem;
          color: var(--muted);
        }

        .detail-row.total {
          margin-top: 15px;
          padding-top: 15px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-weight: 600;
          color: white;
          font-size: 1.1rem;
        }

        .book-button {
          width: 100%;
          padding: 12px;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .book-button:hover:not(:disabled) {
          background: var(--primary-hover);
          transform: translateY(-2px);
        }

        .book-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .book-button:disabled {
          background: #3a3a4a;
          cursor: not-allowed;
          opacity: 0.7;
        }

        @media (max-width: 1200px) {
          .booking-container {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            max-width: 1000px;
          }
          
          .booking-summary {
            grid-column: 2;
            grid-row: 1;
            max-width: 100%;
            margin: 0;
          }
          
          .seat-selection {
            grid-column: 1 / -1;
            grid-row: 2;
          }
        }
        
        @media (max-width: 768px) {
          .booking-container {
            grid-template-columns: 1fr;
            max-width: 100%;
            gap: 20px;
            padding: 0 15px;
          }
          
          .movie-details {
            order: 1;
            max-width: 100%;
            margin: 0;
            position: static;
          }
          
          .seat-selection {
            order: 2;
            padding: 15px;
          }
          
          .booking-summary {
            order: 3;
            position: static;
            max-width: 100%;
          }
          
          .poster-container {
            max-width: 200px;
            margin: 0 auto 15px;
          }
          
          .movies-grid {
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 15px;
          }

          .options-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          }
        }

        @media (max-width: 480px) {
          .header-content {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }
          
          .user-section {
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
          }

          .location-info {
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
          }
          
          .movies-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 10px;
          }
          
          .seat-legend {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 10px;
            justify-content: center;
          }
          
          .legend-item {
            font-size: 0.8rem;
          }
          
          .seat {
            width: 20px;
            height: 20px;
          }
          
          .screen {
            font-size: 0.8rem;
            padding: 8px;
            margin: 10px 0 20px;
          }

          .options-grid {
            grid-template-columns: 1fr;
          }

          .option-button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}