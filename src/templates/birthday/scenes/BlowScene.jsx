import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import NextButton from "../../../shared/components/NextButton";
import CakeStage from "../components/CakeStage";
import Candle from "../components/Candle";

const HOLD_MS = 1600;

export default function BlowScene({ data, onNext }) {
  const [progress, setProgress] = useState(0);
  const [out, setOut] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = () => {
    if (out) return;
    clearInterval(timer.current);
    const t0 = Date.now();
    timer.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - t0) / HOLD_MS) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer.current);
        setOut(true);
      }
    }, 30);
  };

  const stop = () => {
    clearInterval(timer.current);
    setProgress((p) => (p >= 100 ? p : 0));
  };

  const blowing = progress > 0 && !out;

  return (
    <SceneWrapper>
      <p className="mb-4 text-lg font-semibold text-[#7a3b2e]">
        {out ? `Wish made, ${data.receiverName} ✨` : "Take a deep breath… then blow"}
      </p>

      <CakeStage>
        <div className="absolute p-3" style={{ left: 110, bottom: 118 }}>
          <Candle flame={out ? "out" : "lit"} blow={progress / 100} />
        </div>

        {blowing &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{ left: 20, bottom: 205 + (i - 1) * 14 }}
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: 80, opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
            >
              💨
            </motion.span>
          ))}
      </CakeStage>

      {!out ? (
        <div
          className="relative mt-6 h-14 w-60 cursor-pointer touch-none select-none overflow-hidden rounded-full border-2 border-[#ff7a6b]/40 bg-white/70"
          onPointerDown={start}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="absolute inset-y-0 left-0 bg-[#ff7a6b]/60"
            style={{ width: `${progress}%` }}
          />
          <div className="relative flex h-full items-center justify-center font-bold text-[#7a3b2e]">
            💨 Hold to blow
          </div>
        </div>
      ) : (
        <NextButton onClick={onNext} />
      )}
    </SceneWrapper>
  );
}