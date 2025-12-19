import { useEffect, useMemo, useState } from 'react';
import MovieCard from '../components/MovieCard';
import SeatGrid from '../components/SeatGrid';

const MOVIES = [
	{ id: '1', title: 'Tourist Family', price: 180, poster: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/tourist-family-et00423890-1743657022.jpg', synopsis: 'A quirky Sri Lankan family seeking a fresh start in India.' },
	{ id: '2', title: 'Kantha', price: 200, poster: 'https://tse2.mm.bing.net/th/id/OIP.wG4tTV9Uz1dmcHAQ7DbgGgHaJQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3', synopsis: 'Set in 1950s Madras, intertwining lives against social transformation.' },
	{ id: '3', title: 'Dude', price: 160, poster: 'https://media.themoviedb.org/t/p/w500/bfsfrUzyIiGz3i4MMpcuvDGNEaZ.jpg', synopsis: 'Childhood friends Agan and Kural face romantic troubles.' },
	{ id: '4', title: 'Dragon', price: 190, poster: 'https://magzentine.com/wp-content/uploads/2025/02/Dragon-poster.jpg', synopsis: 'A troubled student enters the world of financial fraud.' },
	{ id: '5', title: 'Veera Dheera Sooran (Part 2)', price: 210, poster: 'https://assets.telegraphindia.com/telegraph/2025/Apr/1745474655_1742373519_veera-dheera-sooran.jpg', synopsis: 'Continuation of Kaali the provision store owner\'s story.' },
	{ id: '6', title: 'Thiru.Manickam', price: 170, poster: 'https://xstreamcp-assets-msp.streamready.in/assets/ZEEFIVE/MOVIE/678f46b014e82425c13dd85f/images/LANDSCAPE_169/1920x1080listd4af0efdeff3493cbbd7d8769124674e8a82cbe353fb4024baf03ba081d66bb4.jpg', synopsis: 'A man overcomes opposition to live life on his terms.' },
	{ id: '7', title: 'Bison: Kaalamaadan', price: 200, poster: 'https://www.comingsoon.net/wp-content/uploads/sites/3/2024/05/bison_329684.jpg', synopsis: 'A young man fights to overcome violence in his village.' },
	{ id: '8', title: 'Madharasi', price: 180, poster: 'https://tse4.mm.bing.net/th/id/OIP.LBe61Eht5b4rfbRH29OeJwHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3', synopsis: 'A man with a tragic past joins an operation to stop weapon distribution.' },
	{ id: '9', title: 'Idly Kadai', price: 150, poster: 'https://static.moviecrow.com/gallery/20250113/240164-idly2.jpg', synopsis: 'A rural man moves to Dubai and eventually returns home.' },
	{ id: '10', title: 'Thuppakki', price: 180, poster: 'https://th.bing.com/th/id/R.0d0607e990392b72aca4131e1bc6d6c3?rik=d9h12xmU%2b8SXBQ&riu=http%3a%2f%2f4.bp.blogspot.com%2f-pqeYJiIknDs%2fT584fojI_AI%2fAAAAAAAAFuA%2fcBOsEpBqhtE%2fs1600%2fimage.jpg&ehk=JnVpyioDwjkkZvaTt9iP35WZCbbk%2bfFs%2ff4CEcMjzsM%3d&risl=&pid=ImgRaw&r=0', synopsis: 'An army captain is on a mission to track down and destroy a terrorist gang and deactivate the sleeper cells under its command.' },
	{ id: '11', title: 'Ghilli', price: 220, poster: 'https://wallpaperaccess.com/full/8853354.jpg', synopsis: 'Velu, an aspiring kabaddi player, goes to Madurai to participate in a regional match, where he rescues Dhanalakshmi from Muthupandi, a powerful man keen on marrying the girl against her will.' },
	{ id: '12', title: 'Mersal', price: 150, poster: 'https://tse1.explicit.bing.net/th/id/OIP.CavzT67Tw7T2ufy6ouL0awHaE8?cb=ucfimg2&ucfimg=1&w=2048&h=1367&rs=1&pid=ImgDetMain&o=7&rm=3', synopsis: 'A police officer arrests a doctor for crimes targeting medical professionals but later finds the real culprit in a tale of revenge, corruption and magic.' }
];

export default function Home() {
	const [selectedMovie, setSelectedMovie] = useState(MOVIES[0]);
	const [reservedMap, setReservedMap] = useState({});
	const [selectedSeats, setSelectedSeats] = useState([]);
	const rows = 6, cols = 8;

	// generate deterministic reserved seats per movie (first load)
	useEffect(() => {
		const stored = JSON.parse(localStorage.getItem('bms_reserved') || '{}');
		if (Object.keys(stored).length) { setReservedMap(stored); return; }
		const map = {};
		MOVIES.forEach(m => {
			const reserved = new Set();
			let seed = 1;
			for (let i = 0; i < m.title.length; i++) seed = (seed * 31 + m.title.charCodeAt(i)) % 100000;
			const toReserve = 10 + (seed % 8);
			while (reserved.size < toReserve) {
				const r = Math.floor((seed * 7 + reserved.size * 13) % (rows * cols));
				reserved.add(r);
				seed = (seed * 131 + 17) % 100000;
			}
			map[m.id] = Array.from(reserved);
		});
		localStorage.setItem('bms_reserved', JSON.stringify(map));
		setReservedMap(map);
	}, []);

	useEffect(() => setSelectedSeats([]), [selectedMovie]);

	const total = selectedSeats.length * (selectedMovie?.price || 0);

	function handleBook() {
		if (!selectedSeats.length) return alert('Choose seats first.');
		const bookings = JSON.parse(localStorage.getItem('bms_bookings') || '[]');
		bookings.push({ movieId: selectedMovie.id, seats: selectedSeats, movieTitle: selectedMovie.title, pricePerSeat: selectedMovie.price, date: new Date().toISOString() });
		localStorage.setItem('bms_bookings', JSON.stringify(bookings));
		// mark seats reserved
		const map = { ...reservedMap };
		map[selectedMovie.id] = Array.from(new Set([...(map[selectedMovie.id] || []), ...selectedSeats]));
		localStorage.setItem('bms_reserved', JSON.stringify(map));
		setReservedMap(map);
		setSelectedSeats([]);
		alert('Tickets booked! Check localStorage → bms_bookings');
	}

	return (
		<main className="page">
			<header className="hero">
				<h1>BookMyShow</h1>
				<p>Choose movie, pick seats, book instantly</p>
			</header>

			<section className="selector">
				<div className="movies">
					{MOVIES.map(m => (
						<MovieCard key={m.id} movie={m} active={selectedMovie?.id===m.id} onSelect={() => setSelectedMovie(m)} />
					))}
				</div>

				<aside className="sidebar">
					<div className="screen">SCREEN</div>
					<SeatGrid
						rows={rows}
						cols={cols}
						reserved={(reservedMap[selectedMovie.id] || []).map(Number)}
						selected={selectedSeats}
						onToggle={(idx) => {
							if ((reservedMap[selectedMovie.id] || []).includes(idx)) return;
							setSelectedSeats(s => s.includes(idx) ? s.filter(x => x!==idx) : [...s, idx]);
						}}
					/>
					<div className="summary">
						<h3>{selectedMovie.title}</h3>
						<div>Seats: {selectedSeats.length}</div>
						<div>Total: ₹{total}</div>
						<button className="book" onClick={handleBook}>Book Now</button>
					</div>
				</aside>
			</section>
		</main>
	);
}
