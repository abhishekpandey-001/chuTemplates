import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { RotateCcw } from "lucide-react";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import Sticker from "../components/Sticker";

const COLORS = ["#ff7a6b", "#fcd34d", "#fff7ed", "#f59e0b"];

export default function FinalScene({ data, onReplay }) {
  useEffect(() => {
    let raf;
    const end = Date.now() + 2500;

    confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 }, colors: COLORS });

    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 65, origin: { x: 0, y: 0.7 }, colors: COLORS });
      confetti({ particleCount: 3, angle: 120, spread: 65, origin: { x: 1, y: 0.7 }, colors: COLORS });
      if (Date.now() < end) raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      confetti.reset();
    };
  }, []);

  return (
    <SceneWrapper>
      <Sticker data={data} size="h-28 w-28" />

      <motion.div
        className="mt-4 rounded-3xl bg-white px-6 py-6 shadow-xl"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 120 }}
      >
        <h2 className="text-2xl font-extrabold text-[#e8604f]">
          Happy Birthday, {data.receiverName}! 🎂
        </h2>
        <p className="mt-3 text-base font-semibold leading-relaxed text-[#7a3b2e]">
          {data.wishMessage}
        </p>
        <p className="mt-4 font-bold text-amber-500">With love, {data.senderName}</p>
      </motion.div>

      <motion.button
        onClick={onReplay}
        className="mt-8 flex items-center gap-2 rounded-full bg-[#ff7a6b] px-6 py-3 font-semibold text-white shadow-lg"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <RotateCcw size={18} /> Replay
      </motion.button>
    </SceneWrapper>
  );
}