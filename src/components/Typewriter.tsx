"use client";
import React, { useState, useEffect } from "react";

const phrases = [
  "Reduced Costs",
  "2-way Chat",
  "Global Scale",
  "Beat Competition",
  "Brand Power",
  "ROI Driven",
  "Smart Growth",
];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[index];

      if (!isDeleting) {
        // Typing
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));

        if (displayText === currentPhrase) {
          setIsDeleting(true);
          setSpeed(1500); // Pause at end of phrase
        } else {
          setSpeed(40 + Math.random() * 30); // Accelerated typing speed
        }
      } else {
        // Deleting
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setSpeed(30); // Faster deleting

        if (displayText === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % phrases.length);
          setSpeed(300); // Shorter pause before next phrase
        }
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index, speed]);

  return (
    <span style={{ 
      display: "block", 
      minHeight: "1.25em", 
      marginTop: "0.25rem",
      backgroundImage: "var(--gradient-text)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      fontWeight: 800, 
      position: "relative" 
    }}>
      {displayText}
      <span className="typewriter-cursor" style={{ background: "var(--brand-red)" }} />
    </span>
  );
}
