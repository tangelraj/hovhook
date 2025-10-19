import React from "react";
import UseHoverDemo from "./components/UseHoverDemo"; // Import the demo component

function App() {
  return (
    <div className="font-poppins">
      {/* Page container */}
      <header className="text-center py-6 bg-purple-600 text-white shadow-md">
        <h1 className="text-3xl font-semibold">🖱️ useHover Hook Demo</h1>
        <p className="text-sm mt-1">React + Tailwind CSS Example</p>
      </header>

      {/* Main Content */}
      <main>
        <UseHoverDemo />
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-gray-600 bg-gray-50 border-t mt-8">
        <p>
          Built with <span className="text-purple-600 font-semibold">React</span> &{" "}
          <span className="text-blue-500 font-semibold">Tailwind CSS</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
