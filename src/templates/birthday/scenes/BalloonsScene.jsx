import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import confetti from "canvas-confetti";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import NextButton from "../../../shared/components/NextButton";

const BALLOONS = [
  { letter: "H", color: "from-[#ff9a8b] to-[#ff6b5b]", knot: "#ff6b5b" },
  { letter: "B", color: "from-amber-200 to-amber-400", knot: "#f59e0b" },
  { letter: "D", color: "from-rose-100 to-rose-300", knot: "#fda4af" },
];

function Balloon({ b, i, released, onRelease }) {
  const controls = useAnimation();

  const fly = () => {
    onRelease();
    controls.start({
      y: -520,
      opacity: 0,
      transition: { duration: 1.4, ease: "easeIn" },
    });
  };

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2.4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="flex cursor-grab touch-none flex-col items-center"
        drag={released ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.5}
        dragMomentum={false}
        animate={controls}
        onDragEnd={(_, info) => {
          if (info.offset.y < -70) fly();
        }}
      >
        <div
          className={`h-24 w-20 bg-gradient-to-br shadow-lg ${b.color}`}
          style={{ borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
        >
          <div className="ml-4 mt-4 h-5 w-3 rotate-[20deg] rounded-full bg-white/50" />
        </div>
        <div
          className="h-2 w-3"
          style={{
            background: b.knot,
            clipPath: "polygon(50% 0, 0 100%, 100% 100%)",
          }}
        />
        <div className="h-20 w-px bg-stone-400/70" />
      </motion.div>
    </motion.div>
  );
}

export default function BalloonsScene({ data, onNext }) {
  const [released, setReleased] = useState([false, false, false]);
  const all = released.every(Boolean);

  useEffect(() => {
    if (!all) return;
    const t = setTimeout(
      () =>
        confetti({
          particleCount: 80,
          spread: 90,
          origin: { y: 0.4 },
          colors: ["#ff7a6b", "#fcd34d", "#fff7ed"],
        }),
      700
    );
    return () => clearTimeout(t);
  }, [all]);

  const release = (i) =>
    setReleased((r) => r.map((v, idx) => (idx === i ? true : v)));

  return (
    <SceneWrapper>
      <p className="mb-4 text-lg font-semibold text-[#7a3b2e]">
        {all ? `Happy Birthday, ${data.receiverName}! 🎉` : "Swipe each balloon up ☝️"}
      </p>

      <div className="flex gap-3">
        {BALLOONS.map((b, i) => (
          <div
            key={b.letter}
            className="flex h-16 w-14 items-center justify-center rounded-2xl border-2 border-dashed border-[#ff7a6b]/40"
          >
            {released[i] && (
              <motion.span
                className="text-4xl font-extrabold text-[#e8604f]"
                initial={{ scale: 0, y: 40, rotate: -25 }}
                animate={{ scale: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 11 }}
              >
                {b.letter}
              </motion.span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-start justify-center gap-6">
        {BALLOONS.map((b, i) => (
          <Balloon
            key={b.letter}
            b={b}
            i={i}
            released={released[i]}
            onRelease={() => release(i)}
          />
        ))}
      </div>

      {all && <NextButton onClick={onNext} />}
    </SceneWrapper>
  );
}