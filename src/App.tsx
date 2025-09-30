import { useEffect, useState } from "react";
import { initMIDI, handleKeyboardSim } from "./midi";

type DrumHit = {
  name: string;
  timestamp: number;
};

function App() {
  const [lastHit, setLastHit] = useState<DrumHit | null>(null);

  useEffect(() => {
    initMIDI(setLastHit);
    window.addEventListener("keydown", (e) => handleKeyboardSim(setLastHit, e));
    return () => window.removeEventListener("keydown", (e) => handleKeyboardSim(setLastHit, e));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-3xl mb-6">GrooveSync Test</h1>
      {lastHit ? (
        <div
          key={lastHit.timestamp} // re-trigger animation on each hit
          className="text-5xl font-bold animate-pulse"
        >
          {lastHit.name}
        </div>
      ) : (
        <p className="text-lg">Hit a drum to see it here!</p>
      )}
    </div>
  );
}

export default App;
