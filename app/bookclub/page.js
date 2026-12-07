
"use client";

import { useState } from "react";
import "./bookclub.css";

const members = [
  "Sandro",
  "Chef",
  "Conor",
  "Cooper",
  "Luca",
  "Matt",
  "Reza",
  "Zach",
];

export default function Bookclub() {
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [showJakeOptions, setShowJakeOptions] = useState(false);
  const [success, setSuccess] = useState(false);
  const [confetti, setConfetti] = useState(false);

  function submitName(e) {
    e.preventDefault();

    const entered = name.trim().toLowerCase();

    setError(false);

    if (entered === "jake") {
      setShowJakeOptions(true);
      return;
    }

    const member = members.find(
      (m) => m.toLowerCase() === entered
    );

    if (member) {
      setSuccess(true);
      return;
    }

    setError(true);
  }

  function selectJake(choice) {
    if (choice === "Grim") {
      setSuccess(true);
      setConfetti(true);
    } else {
      setSuccess(true);
    }
  }

  return (
    <main className="login-page">
      {confetti && (
        <div className="confetti">
          {Array.from({ length: 100 }, (_, i) => (
            <span key={i} style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              background: ["#d18b57", "#718c69", "#e6c86e", "#b77c86"][i % 4]
            }}>
              {i % 3 === 0 ? "✦" : ""}
            </span>
          ))}
        </div>
      )}

      <div className="login-card">
        <div className="login-eyebrow">
          BOOK BUDDIES · PRIVATE MEMBERS CLUB
        </div>

        <div className="login-monogram">BB</div>

        {!success && !showJakeOptions && (
          <>
            <h1>Well, hello.</h1>
            <p className="login-subtitle">
              A little reading. A little discussion.
              A questionable amount of bureaucracy.
            </p>

            <form onSubmit={submitName}>
              <label htmlFor="member-name">
                FIRST NAME
              </label>

              <input
                id="member-name"
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(false);
                }}
                placeholder="Who goes there?"
              />

              {error && (
                <p className="login-error">
                  Name not recognized, try using a name Jake might call you
                </p>
              )}

              <button type="submit">
                ENTER THE CLUB →
              </button>
            </form>
          </>
        )}

        {showJakeOptions && !success && (
          <>
            <h1>Which one?</h1>
            <p className="login-subtitle">
              We've got a few of those.
            </p>

            <div className="jake-options">
              <button onClick={() => selectJake("Grim")}>
                Grim
              </button>
              <button onClick={() => selectJake("Other")}>
                Carlson
              </button>
            </div>
          </>
        )}

        {success && (
          <>
            <div className="welcome-icon">✦</div>
            <h1>
              {confetti
                ? "Welcome Jake 'King of Fun' Grim."
                : `Welcome, ${showJakeOptions ? "Jake" : members.find(m => m.toLowerCase() === name.trim().toLowerCase())}!`}
            </h1>
            <p className="login-subtitle">
              Your membership has been acknowledged.
              Please proceed to the reading room.
            </p>

            <a href="/bookclub/reading-room" className="enter-link">
              ENTER BOOK BUDDIES →
            </a>
          </>
        )}

        <div className="login-footer">
          EST. QUESTIONABLE READING HABITS
        </div>
      </div>
    </main>
  );
}
