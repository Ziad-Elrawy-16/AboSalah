export default function ColorPicker({ colors, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="اللون">
      {colors.map(c => (
        <button key={c.name} type="button" role="radio" aria-checked={value === c.name} className={`inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-3 py-1 text-sm transition ${value === c.name ? 'border-primary ring-2 ring-primary' : ''}`} onClick={() => onChange(c.name)}>
          <span className="inline-block h-4 w-4 rounded-full border border-base-content/30 align-middle" style={{ background: c.hex }} />{c.name}
        </button>
      ))}
    </div>
  );
}
