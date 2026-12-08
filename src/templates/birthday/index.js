import GiftScene from "./scenes/GiftScene";
import CakeScene from "./scenes/CakeScene";
import BalloonsScene from "./scenes/BalloonsScene";
import ScratchScene from "./scenes/ScratchScene";
import BlowScene from "./scenes/BlowScene";
import FinalScene from "./scenes/FinalScene";
import { data } from "./mockData";

export default {
  id: "birthday",
  title: "Candle Wish",
  emoji: "🎂",
  description:
    "A birthday surprise. Open the gift, light the candle, release the balloons, scratch your wish and blow it out.",
  theme: {
    bg: "bg-gradient-to-b from-orange-50 via-rose-100 to-amber-100",
    floater: "🎈",
    accent: "bg-[#ff7a6b]",
  },
  mockData: data,
  scenes: [
    GiftScene,
    CakeScene,
    BalloonsScene,
    ScratchScene,
    BlowScene,
    FinalScene,
  ],
  steps: [
    {
      title: "The birthday star",
      scene: 1,
      fields: [
        { key: "receiverName", label: "Their name", placeholder: "Riya", required: true },
      ],
    },
    {
      title: "Your wish",
      scene: 3,
      fields: [
        { key: "wishMessage", type: "textarea", label: "Birthday wish message", placeholder: "Write something from the heart..." },
        {
          key: "sticker",
          type: "emoji",
          label: "Pick a sticker",
          options: ["🐻", "🐼", "🧸", "🐰", "🦊", "🐱", "🥳", "💖", "🎂", "⭐"],
        },
        { key: "photos", type: "photos", max: 1, label: "Or upload your own sticker / photo (optional)" },
      ],
    },
    {
      title: "From",
      scene: 5,
      fields: [
        { key: "senderName", label: "Your name", placeholder: "Manu", required: true },
      ],
    },
  ],
};