import drumMap from "./drumConfig";
import keyMap from "./keyboardConfig";

type SetLastHit = (hit: { name: string; timestamp: number }) => void;

export async function initMIDI(setLastHit: SetLastHit) {
  if (!("requestMIDIAccess" in navigator)) {
    console.error("Web MIDI API not supported in this browser.");
    return;
  }

  try {
    const midiAccess = await navigator.requestMIDIAccess();

    for (const input of midiAccess.inputs.values()) {
      console.log(`Connected to: ${input.name}`);

      input.onmidimessage = (event: any) => {
        if (event.data) {
          const [status, note, velocity] = event.data;
          if (status > 0 && note > 0 && velocity > 0) {
            const drum = drumMap[note] || `Unknown (${note})`;
            setLastHit({ name: drum, timestamp: Date.now() });
          }
        }
      };
    }
  } catch (err) {
    console.error("Failed to access MIDI devices:", err);
  }
}

// Simulate MIDI input using keyboard keys when no MIDI device is available
export function handleKeyboardSim(setLastHit: SetLastHit, e: KeyboardEvent) {
  const note = keyMap[e.key.toLowerCase()];
  if (note) {
    const drum = drumMap[note] || `Unknown (${note})`;
    setLastHit({ name: drum, timestamp: Date.now() });
  }
}
