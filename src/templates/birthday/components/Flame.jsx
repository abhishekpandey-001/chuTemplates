import { motion } from "framer-motion";

// state: "off" | "lit" | "out", blow: 0 to 1 (how hard it is being blown)
export default function Flame({ state = "lit", blow = 0 }) {
  const b = Math.round(blow * 5) / 5;

  return (
    <div className="relative h-6 w-3">
      {state === "lit" && (
        <>
          <motion.div
            className="absolute rounded-full"
            style={{
              left: -26,
              top: -22,
              height: 64,
              width: 64,
              background:
                "radial-gradient(circle, rgba(251,191,36,0.55), transparent 70%)",
            }}
            animate={{ opacity: [0.5, 1, 0.65], scale: [1, 1.1, 0.95] }}
            transition={{ duration: 0.7, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-1/2 -ml-2"
            style={{ originY: 1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 12 }}
          >
            <motion.div
              className="h-6 w-4"
              style={{
                transformOrigin: "bottom center",
                borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%",
                background:
                  "linear-gradient(to top, #f59e0b, #fde047 65%, #fffbeb)",
              }}
              animate={{
                scaleY: [1, 1.15, 0.92, 1.1, 1].map((v) => v * (1 - b * 0.35)),
                skewX: [0, -5, 4, -3, 0].map((v) => v - b * 22),
              }}
              transition={{ duration: 0.7 - b * 0.4, repeat: Infinity }}
            />
          </motion.div>
        </>
      )}

      {state === "out" &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute bottom-3 left-1/2 -ml-1 h-2 w-2 rounded-full bg-stone-400/70"
            initial={{ y: 0, x: 0, opacity: 0.8, scale: 1 }}
            animate={{ y: -50 - i * 10, x: (i - 1) * 10, opacity: 0, scale: 4 }}
            transition={{ duration: 1.4, delay: i * 0.2 }}
          />
        ))}
    </div>
  );
}