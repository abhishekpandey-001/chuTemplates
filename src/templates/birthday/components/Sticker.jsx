import { motion } from "framer-motion";

export default function Sticker({ data, size = "h-24 w-24", delay = 0 }) {
  const photo = data.photos[0];

  return (
    <motion.div
      className={`flex items-center justify-center ${size}`}
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: [-8, 8, -8] }}
      transition={{
        scale: { type: "spring", stiffness: 200, damping: 10, delay },
        rotate: { duration: 3, repeat: Infinity, delay },
      }}
      style={{
        filter:
          "drop-shadow(0 0 3px #fff) drop-shadow(0 3px 5px rgba(0,0,0,0.25))",
      }}
    >
      {photo ? (
        <img src={photo} alt="" className="h-full w-full object-contain" />
      ) : (
        <span className="text-7xl">{data.sticker}</span>
      )}
    </motion.div>
  );
}