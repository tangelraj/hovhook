import React, { useRef, useState, useEffect, useCallback } from "react";

// --------------------
// Custom Hook: useHover
// --------------------
export function useHover() {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    node.addEventListener("mouseenter", handleMouseEnter);
    node.addEventListener("mouseleave", handleMouseLeave);

    // cleanup
    return () => {
      node.removeEventListener("mouseenter", handleMouseEnter);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseEnter, handleMouseLeave]);

  return [isHovered, ref];
}

// --------------------
// Demo Component
// --------------------
export default function UseHoverDemo() {
  const [isHovered, ref] = useHover();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="space-y-6 max-w-md w-full text-center">
        <div
          ref={ref}
          className={`rounded-2xl p-10 shadow-lg border-2 transition-transform transform duration-300 ${
            isHovered
              ? "scale-105 bg-purple-100 border-purple-300"
              : "bg-white border-gray-100"
          }`}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            Hover Me 👋
          </h2>
          <p className="text-gray-600">
            {isHovered
              ? "You are hovering over this box!"
              : "Move your mouse over this box to see the effect."}
          </p>
        </div>

        <div className="text-gray-600">
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`font-medium ${
                isHovered ? "text-purple-600" : "text-gray-500"
              }`}
            >
              {isHovered ? "Hovered" : "Not hovered"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
