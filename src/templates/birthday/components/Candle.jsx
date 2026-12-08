import Flame from "./Flame";

export default function Candle({ flame = "lit", blow = 0 }) {
  return (
    <div className="relative flex w-3 flex-col items-center">
      <Flame state={flame} blow={blow} />
      <div className="h-1 w-px bg-stone-700" />
      <div
        className="h-14 w-3 rounded-sm shadow"
        style={{
          background:
            "repeating-linear-gradient(45deg, #fff7ed 0 5px, #ff7a6b 5px 10px)",
        }}
      />
    </div>
  );
}