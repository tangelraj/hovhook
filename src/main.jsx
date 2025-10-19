import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import HoverCard from "./hoverCard.jsx"; // ✅ import HoverCard
import UseHoverDemo from "./components/UseHoverDemo.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HoverCard />
    <UseHoverDemo /> {/* renders the hover card */}
  </React.StrictMode>
);
