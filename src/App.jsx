// React version of the Ear Training App with Tone.js and Piano Keyboard
// File: App.jsx

import React, { useState, useEffect } from "react";
import * as Tone from "tone";
import "./App.css";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const KEY_MAP = {
  q: "C4",
  2: "C#4",
  w: "D4",
  3: "D#4",
  e: "E4",
  r: "F4",
  5: "F#4",
  t: "G4",
  6: "G#4",
  y: "A4",
  7: "A#4",
  u: "B4",
  i: "C5",
};

function App() {
  const [selectedNotes, setSelectedNotes] = useState([
    "C",
    "D",
    "E",
    "F",
    "G",
    "A",
    "B",
  ]);
  const [noteAmount, setNoteAmount] = useState(3);
  const [bpm, setBpm] = useState(60);
  const synth = new Tone.Synth().toDestination();

  const handleCheckboxChange = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  const startPractice = () => {
    if (selectedNotes.length === 0) {
      alert("Please select at least one note.");
      return;
    }

    const interval = 60000 / bpm;
    const sequence = Array.from({ length: noteAmount }, () => {
      const octave = 4;
      return (
        selectedNotes[Math.floor(Math.random() * selectedNotes.length)] + octave
      );
    });

    let index = 0;
    const playNote = () => {
      if (index < sequence.length) {
        const note = sequence[index];
        synth.triggerAttackRelease(note, "8n");
        console.log("Play:", note);
        index++;
        setTimeout(playNote, interval);
      }
    };

    Tone.start().then(playNote);
  };

  const handleKeyDown = (e) => {
    const note = KEY_MAP[e.key];
    if (note) {
      synth.triggerAttackRelease(note, "8n");
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const renderPianoKeys = () => {
    return Object.entries(KEY_MAP).map(([key, note]) => (
      <div
        key={note}
        className={`piano-key ${note.includes("#") ? "black" : "white"}`}
        data-note={note}
      >
        <span className="key-label">{key.toUpperCase()}</span>
      </div>
    ));
  };

  return (
    <div className="App">
      <h1>Ear Training App</h1>
      <div className="controls">
        <h2>Practice Mode</h2>
        <div className="customization">
          <label>Allowed Notes:</label>
          <div className="note-options">
            {NOTES.map((note) => (
              <label key={note}>
                <input
                  type="checkbox"
                  value={note}
                  checked={selectedNotes.includes(note)}
                  onChange={() => handleCheckboxChange(note)}
                />
                {note}
              </label>
            ))}
          </div>

          <label htmlFor="noteAmount">Amount of Notes: {noteAmount}</label>
          <input
            type="range"
            id="noteAmount"
            min="2"
            max="12"
            value={noteAmount}
            onChange={(e) => setNoteAmount(parseInt(e.target.value))}
          />

          <label htmlFor="bpm">BPM (Speed): {bpm}</label>
          <input
            type="range"
            id="bpm"
            min="30"
            max="240"
            value={bpm}
            onChange={(e) => setBpm(parseInt(e.target.value))}
          />

          <button onClick={startPractice}>Start Practice</button>
        </div>

        <div className="piano">
          <div className="black-keys-row">
            {["2", "3", "5", "6", "7"].map((key, index) => (
              <div key={index} className="key black-key">
                <span>{key}</span>
              </div>
            ))}
          </div>

          <div className="white-keys-row">
            {["Q", "W", "E", "R", "T", "Y", "U", "I"].map((key, index) => (
              <div key={index} className="key white-key">
                <span>{key}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
