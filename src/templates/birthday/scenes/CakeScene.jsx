import { useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import NextButton from "../../../shared/components/NextButton";
import CakeStage from "../components/CakeStage";
import Candle from "../components/Candle";

export default function CakeScene({ data, onNext }) {
  const x = useMotionValue(-110);
  const y = useMotionValue(-70);
  const [placed, setPlaced] = useState(false);
  const [lit, setLit] = useState(false);

  const end = () => {
    if (placed) return;
    if (Math.abs(x.get()) < 40 && Math.abs(y.get()) < 40) {
      animate(x, 0, { type: "spring", stiffness: 260, damping: 14 });
      animate(y, 0, { type: "spring", stiffness: 260, damping: 14 });
      setPlaced(true);
      setTimeout(() => setLit(true), 500);
    }
  };

  return (
    <SceneWrapper>
      <p className="mb-4 text-lg font-semibold text-[#7a3b2e]">
        {lit ? "The flame is lit 🔥" : "Drag the candle onto the cake"}
      </p>

      <CakeStage>
        <motion.div
          className="absolute touch-none p-3"
          style={{
            left: 110,
            bottom: 118,
            x,
            y,
            cursor: placed ? "default" : "grab",
          }}
          drag={!placed}
          dragMomentum={false}
          dragElastic={0.1}
          onDragEnd={end}
          whileTap={placed ? {} : { scale: 1.1 }}
        >
          <Candle flame={lit ? "lit" : "off"} />
        </motion.div>

        {lit &&
          ["✨", "✨", "✨", "✨"].map((s, i) => (
            <motion.span
              key={i}
              className="absolute text-lg"
              style={{ left: 118 + (i - 1.5) * 18, bottom: 215 }}
              initial={{ y: 0, opacity: 0, scale: 0.4 }}
              animate={{ y: -40, opacity: [0, 1, 0], scale: [0.4, 1.2, 0.6] }}
              transition={{ duration: 1.4, delay: i * 0.12 }}
            >
              {s}
            </motion.span>
          ))}
      </CakeStage>

      <div className="mt-4 min-h-[3.5rem]">
        {lit && (
          <motion.p
            className="text-2xl font-bold text-[#e8604f]"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            Make a wish, {data.receiverName}.
          </motion.p>
        )}
      </div>

      {lit && <NextButton onClick={onNext} />}
    </SceneWrapper>
  );
}