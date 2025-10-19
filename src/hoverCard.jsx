import React from "react";
import { useHover } from "./components/UseHoverDemo"; // ✅ import the hook we created earlier

export default function HoverCard() {
  const [isHovered, ref] = useHover();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div
        ref={ref}
        className={`w-80 h-48 rounded-2xl shadow-lg border-2 transform transition-all duration-300 cursor-pointer
        ${isHovered ? "scale-105 bg-gradient-to-r from-purple-400 to-pink-400 text-white" : "bg-white text-gray-800 border-gray-100"}`}
      >
        <div className="flex flex-col h-full items-center justify-center text-center p-6">
          <h2 className="text-2xl font-semibold mb-2">Hover Card</h2>
          <p className="text-sm">
            {isHovered ? "🌈 You’re hovering over the card!" : "Move your mouse over this card."}
          </p>
        </div>
      </div>
    </div>
  );
}
