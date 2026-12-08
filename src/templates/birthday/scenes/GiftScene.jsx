import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import NextButton from "../../../shared/components/NextButton";

const COLORS = ["#ff7a6b", "#fcd34d", "#fff7ed", "#f59e0b"];
const BITS = ["✨", "🎉", "🎈", "⭐", "💖", "🎊"];

export default function GiftScene({ data, onNext }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const openBox = () => {
    if (open) return;
    setOpen(true);
    confetti({
      particleCount: 70,
      spread: 80,
      startVelocity: 35,
      origin: { y: 0.55 },
      colors: COLORS,
    });
  };

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <SceneWrapper>
      <p className="mb-24 text-lg font-semibold text-[#7a3b2e]">
        {data.receiverName}, something is waiting for you…
      </p>

      <motion.div
        className="relative h-48 w-44 cursor-pointer"
        onClick={openBox}
        animate={
          open
            ? { rotate: 0 }
            : { rotate: [0, -4, 4, -4, 4, 0], y: [0, -6, 0] }
        }
        transition={
          open ? {} : { duration: 0.9, repeat: Infinity, repeatDelay: 1.2 }
        }
        whileHover={open ? {} : { scale: 1.05 }}
      >
        {/* glow */}
        <motion.div
          className="absolute left-1/2 top-4 -ml-24 h-48 w-48 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(252,211,77,0.8), transparent 70%)",
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={open ? { opacity: 1, scale: 1.3 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* surprise rising out of the box */}
        <motion.div
          className="absolute bottom-24 left-1/2 -ml-8 text-6xl"
          initial={{ y: 0, scale: 0, opacity: 0 }}
          animate={open ? { y: -95, scale: 1, opacity: 1 } : {}}
          transition={{ type: "spring", delay: 0.35, stiffness: 120, damping: 10 }}
        >
          🎂
        </motion.div>

        {/* flying bits */}
        {open &&
          BITS.map((b, i) => {
            const angle = (i / BITS.length) * Math.PI;
            return (
              <motion.span
                key={i}
                className="absolute bottom-28 left-1/2 -ml-3 text-2xl"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{
                  x: -Math.cos(angle) * 120,
                  y: -Math.sin(angle) * 130 - 20,
                  opacity: [0, 1, 0],
                  scale: [0.4, 1.2, 0.8],
                  rotate: [0, 180],
                }}
                transition={{ duration: 1.6, delay: 0.3 + i * 0.06 }}
              >
                {b}
              </motion.span>
            );
          })}

        {/* box */}
        <div className="absolute bottom-0 left-2 h-28 w-40 rounded-b-2xl bg-gradient-to-b from-[#ff8c7d] to-[#ff7a6b] shadow-xl">
          <div className="absolute inset-y-0 left-1/2 -ml-4 w-8 bg-gradient-to-b from-amber-200 to-amber-400" />
        </div>

        {/* lid */}
        <motion.div
          className="absolute bottom-28 left-0 h-10 w-44 rounded-lg bg-gradient-to-b from-[#ff9a8b] to-[#ff7a6b] shadow-lg"
          animate={
            open
              ? { y: -85, x: -35, rotate: -28 }
              : { y: 0, x: 0, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 140, damping: 9 }}
        >
          <div className="absolute inset-y-0 left-1/2 -ml-4 w-8 bg-gradient-to-b from-amber-200 to-amber-400" />
          <div className="absolute -top-5 left-1/2 -ml-7 flex">
            <div className="h-7 w-7 -rotate-12 rounded-full border-4 border-amber-300" />
            <div className="-ml-1 h-7 w-7 rotate-12 rounded-full border-4 border-amber-300" />
          </div>
        </motion.div>
      </motion.div>

      <div className="mt-8 min-h-[3.5rem]">
        {!open && <p className="text-sm text-[#e8604f]">Tap the gift 🎁</p>}
        {ready && (
          <motion.p
            className="text-2xl font-bold text-[#e8604f]"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            A tiny birthday delivery…
          </motion.p>
        )}
      </div>

      {ready && <NextButton onClick={onNext} />}
    </SceneWrapper>
  );
}