import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SceneWrapper from "../../../shared/components/SceneWrapper";
import NextButton from "../../../shared/components/NextButton";
import Sticker from "../components/Sticker";

export default function ScratchScene({ data, onNext }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    c.width = c.offsetWidth;
    c.height = c.offsetHeight;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#fde68a");
    g.addColorStop(0.5, "#f5c542");
    g.addColorStop(1, "#d99a0b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);

    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
      ctx.beginPath();
      ctx.arc(Math.random() * c.width, Math.random() * c.height, Math.random() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#7a3b2e";
    ctx.font = "bold 20px Quicksand, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch for your wish ✨", c.width / 2, c.height / 2);
  }, []);

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const scratch = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    const p = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 40;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };

  const down = (e) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = pos(e);
    scratch(e);
  };

  const move = (e) => {
    if (drawing.current && !revealed) scratch(e);
  };

  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    const c = canvasRef.current;
    const px = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < px.length; i += 16) {
      total++;
      if (px[i] === 0) cleared++;
    }
    if (cleared / total > 0.5) setRevealed(true);
  };

  return (
    <SceneWrapper>
      <p className="mb-5 text-lg font-semibold text-[#7a3b2e]">
        {revealed ? "Your wish 💌" : "A golden card, just for you"}
      </p>

      <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex h-full flex-col items-center justify-center gap-3 overflow-y-auto px-6 py-4">
          <div className="h-20 w-20">
            {revealed && <Sticker data={data} size="h-20 w-20" />}
          </div>
          <p className="text-base font-semibold leading-relaxed text-[#7a3b2e]">
            {data.wishMessage}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${
            revealed ? "pointer-events-none opacity-0" : "cursor-pointer"
          }`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        />
      </div>

      {revealed && <NextButton onClick={onNext} />}
    </SceneWrapper>
  );
}