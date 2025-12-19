export default function SeatGrid({ rows=6, cols=8, reserved=[], selected=[], onToggle }) {
  const total = rows*cols;
  return (
    <div className="seats">
      {Array.from({length: total}).map((_, i) => {
        const isReserved = reserved.includes(i);
        const isSelected = selected.includes(i);
        return (
          <button
            key={i}
            className={'seat' + (isReserved? ' reserved' : '') + (isSelected? ' selected' : '')}
            onClick={() => onToggle(i)}
            disabled={isReserved}
            aria-label={`seat-${i}`}
          />
        );
      })}
    </div>
  );
}
