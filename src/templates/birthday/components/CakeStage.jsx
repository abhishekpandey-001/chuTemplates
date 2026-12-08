export default function CakeStage({ children }) {
  return (
    <div className="relative mx-auto h-80 w-64">
      <div className="absolute bottom-0 left-4 h-3 w-56 rounded-full bg-amber-200 shadow-lg" />

      {/* bottom tier */}
      <div className="absolute bottom-3 left-8 h-16 w-48 overflow-hidden rounded-t-xl rounded-b-lg bg-gradient-to-b from-[#ff9a8b] to-[#ff7a6b] shadow-md">
        <div className="absolute inset-x-0 top-0 h-4 bg-amber-50" />
        <div className="absolute inset-x-0 top-3 flex justify-around">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-3 w-5 rounded-b-full bg-amber-50" />
          ))}
        </div>
        <div className="absolute bottom-2 inset-x-0 flex justify-around px-2">
          {["bg-amber-300", "bg-amber-50", "bg-amber-300", "bg-amber-50", "bg-amber-300"].map((c, i) => (
            <div key={i} className={`h-2 w-2 rounded-full ${c}`} />
          ))}
        </div>
      </div>

      {/* top tier */}
      <div className="absolute bottom-[76px] left-14 h-14 w-36 overflow-hidden rounded-t-xl bg-gradient-to-b from-amber-50 to-amber-100 shadow-md">
        <div className="absolute inset-x-0 top-0 h-3 bg-[#ff7a6b]/80" />
        <div className="absolute inset-x-0 top-2 flex justify-around">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-3 w-4 rounded-b-full bg-[#ff7a6b]/80" />
          ))}
        </div>
        <div className="absolute bottom-3 inset-x-0 flex justify-around px-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="text-xs">⭐</div>
          ))}
        </div>
      </div>

      {children}
    </div>
  );
}