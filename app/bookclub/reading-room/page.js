
"use client";

import { useEffect, useState } from "react";
import "./reading-room.css";

const schedule = [
  ["DEC 06", "Sunday", 1, 9],
  ["DEC 07", "Monday", 10, 18],
  ["DEC 08", "Tuesday", 19, 27],
  ["DEC 09", "Wednesday", 28, 36],
  ["DEC 10", "Thursday", 37, 45],
  ["DEC 11", "Friday", 46, 54],
  ["DEC 12", "Saturday", 55, 63],
  ["DEC 13", "Sunday", 64, 72],
  ["DEC 14", "Monday", 73, 81],
  ["DEC 15", "Tuesday", 82, 90],
  ["DEC 16", "Wednesday", 91, 99],
  ["DEC 17", "Thursday", 100, 108],
  ["DEC 18", "Friday", 109, 117],
  ["DEC 19", "Saturday", 118, 126],
  ["DEC 20", "Sunday", 127, 136],
];

export default function ReadingRoom() {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("bookclub-reading-progress");
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "bookclub-reading-progress",
      JSON.stringify(completed)
    );
  }, [completed]);

  const pagesRead = completed.reduce((total, index) => {
    return total + schedule[index][3] - schedule[index][2] + 1;
  }, 0);

  const progress = Math.min(100, Math.round((pagesRead / 136) * 100));

  function toggleDay(index) {
    setCompleted((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  }

  return (
    <main className="reading-room">
      <nav className="rr-nav">
        <a href="/">BOOK BUDDIES</a>
        <span>THE READING ROOM</span>
        <span>VOL. 001 / 2026</span>
      </nav>

      <header className="rr-header">
        <div className="rr-eyebrow">CURRENTLY ON THE NIGHTSTAND</div>
        <h1>Currently Reading.</h1>
        <p>One book. Fifteen days. A modest literary commitment.</p>
      </header>

      <section className="rr-feature">
        <div className="rr-book-cover">
          <span className="rr-cover-small">A NOVEL</span>
          <div className="rr-cover-art">
            <div className="rr-sun" />
            <div className="rr-mountains" />
            <div className="rr-river" />
          </div>
          <div className="rr-cover-title">THE<br />RIVER</div>
          <div className="rr-cover-author">PETER HELLER</div>
        </div>

        <div className="rr-book-details">
          <div className="rr-eyebrow">01 / THE CURRENT SELECTION</div>
          <h2>The River</h2>
          <h3>Peter Heller</h3>

          <p className="rr-description">
            Two college friends embark on a wilderness canoe trip
            in northern Canada. What begins as an escape into the
            backcountry becomes a fight for survival.
          </p>

          <div className="rr-metadata">
            <div>
              <span>AUTHOR</span>
              <strong>Peter Heller</strong>
            </div>
            <div>
              <span>LENGTH</span>
              <strong>272 pages</strong>
            </div>
            <div>
              <span>GENRE</span>
              <strong>Fiction / Adventure</strong>
            </div>
          </div>

          <div className="rr-goal-label">
            <span>THE GROUP READING GOAL</span>
            <span>DECEMBER 20, 2026</span>
          </div>

          <div className="rr-progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="rr-progress-stats">
            <strong>{pagesRead} / 136 pages</strong>
            <span>{progress}% complete</span>
          </div>

          <p className="rr-small-note">
            Halfway through the book by December 20.
          </p>
        </div>
      </section>

      <section className="rr-schedule">
        <div className="rr-schedule-heading">
          <div>
            <div className="rr-eyebrow">THE PLAN / DECEMBER 06–20</div>
            <h2>Reading Schedule.</h2>
            <p>Check off each day as you finish your reading.</p>
          </div>
          <div className="rr-completion">
            <strong>{completed.length}<span>/15</span></strong>
            <small>DAYS COMPLETE</small>
          </div>
        </div>

        <div className="rr-table">
          <div className="rr-table-head">
            <span>DATE</span>
            <span>READING ASSIGNMENT</span>
            <span>PROGRESS</span>
          </div>

          {schedule.map(([date, day, start, end], index) => {
            const done = completed.includes(index);

            return (
              <div className={`rr-row ${done ? "is-done" : ""}`} key={date}>
                <div className="rr-date">
                  <strong>{date}</strong>
                  <span>{day}</span>
                </div>

                <div className="rr-assignment">
                  <strong>Pages {start}–{end}</strong>
                  <span>{end - start + 1} pages</span>
                </div>

                <button
                  className="rr-complete"
                  onClick={() => toggleDay(index)}
                >
                  <span className="rr-checkbox">
                    {done ? "✓" : ""}
                  </span>
                  {done ? "READ" : "MARK READ"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="rr-finish">
          <div className="rr-eyebrow">THE DESTINATION</div>
          <h2>Page 136.</h2>
          <p>
            Sunday, December 20. Halfway through The River.
            Ideally with something interesting to say about it.
          </p>
        </div>
      </section>

      <footer className="rr-footer">
        <span>BOOK BUDDIES / READING ROOM</span>
        <span>PLEASE RETURN YOUR BOOKS ON TIME.</span>
      </footer>
    </main>
  );
}
