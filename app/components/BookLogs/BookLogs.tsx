"use client";

import React, { useState } from "react";

const BOOKS_BY_YEAR = [
  {
    year: 2026,
    books: [
      "dune messiah",
      "dune",
      "strangers",
      "everything i know about love",
      "morning star",
      "golden son",
      "red rising",
      "eat pray love",
    ],
  },
];

const FONT_FAMILIES = [
  'Georgia, serif',
  '"Courier New", monospace',
  '"Comic Sans MS", "Chalkboard SE", cursive',
  'Impact, "Arial Black", sans-serif',
  '"Times New Roman", Times, serif',
  '"Trebuchet MS", sans-serif',
  '"Brush Script MT", "Snell Roundhand", cursive',
  'Papyrus, fantasy',
  '"American Typewriter", "Courier New", monospace',
  'Futura, "Century Gothic", sans-serif',
  'Didot, "Bodoni 72", serif',
  '"Marker Felt", "Comic Sans MS", cursive',
  '"Zapfino", cursive',
  'Copperplate, "Copperplate Gothic Light", fantasy',
];

function pickFontsWithoutAdjacentRepeats(count: number) {
  const picked: string[] = [];
  for (let i = 0; i < count; i++) {
    const choices = FONT_FAMILIES.filter((font) => font !== picked[i - 1]);
    picked.push(choices[Math.floor(Math.random() * choices.length)]);
  }
  return picked;
}

const TOTAL_LINES = BOOKS_BY_YEAR.reduce((sum, { books }) => sum + books.length + 1, 0);

export default function BookLogs() {
  const [fonts] = useState(() => pickFontsWithoutAdjacentRepeats(TOTAL_LINES));
  let lineIdx = 0;

  return (
    <>
      {BOOKS_BY_YEAR.map(({ year, books }, yearIdx) => (
        <section key={year} className={yearIdx > 0 ? "mt-2" : undefined}>
          <h2 className="m-0 text-[inherit]" style={{ fontFamily: fonts[lineIdx++] }}>
            {year}
          </h2>
          <ul className="list-disc m-0 pl-[1.5em]">
            {books.map((title, i) => (
              <li key={title} style={{ fontFamily: fonts[lineIdx++] }}>
                {title}
                {yearIdx === BOOKS_BY_YEAR.length - 1 && i === books.length - 1 && <span className="caret" aria-hidden />}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
