export default function MovieCard({ movie, active, onSelect }) {
  return (
    <div className={'card' + (active? ' active' : '')} onClick={onSelect} role="button" tabIndex={0}>
      <div className="thumb" style={{ backgroundImage: `url(${movie.poster})` }} />
      <div className="meta">
        <h4>{movie.title}</h4>
        <div className="price">₹{movie.price}</div>
      </div>
      {/* synopsis overlay shown on hover */}
      <div className="desc" aria-hidden="true">{movie.synopsis}</div>
    </div>
  );
}
