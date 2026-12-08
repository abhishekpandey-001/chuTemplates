export default function EmojiPicker({ label, options, value, onChange }) {
  return (
    <div className="mb-4">
      <span className="mb-2 block text-sm font-semibold text-pink-600">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((e) => (
          <button
            type="button"
            key={e}
            onClick={() => onChange(value === e ? "" : e)}
            className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition ${
              value === e
                ? "scale-110 bg-pink-100 ring-2 ring-pink-400"
                : "bg-pink-50 hover:bg-pink-100"
            }`}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}