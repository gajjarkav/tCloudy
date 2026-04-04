"use client";
import React, { useState, useEffect } from "react";

const phrases = [
  "Help to Reduce Marketing tool cost",
  "Have 2-way Conversations",
  "Text Thousands of People at Once",
  "Stand-out from competition",
  "Improve your brand awareness",
  "Align with target audience",
  "Improve efficiency and save",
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
    <span style={{ color: "#1e0050", fontWeight: 700, display: "inline-block", position: "relative" }}>
      {displayText}
      <span className="typewriter-cursor" />
    </span>
  );
}
