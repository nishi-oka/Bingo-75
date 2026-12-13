import { useState } from "react";

const numbers = Array.from({ length: 75 }, (_, i) => i + 1);

export default function useBingo() {
  const [drawn, setDrawn] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const isLastDraw = drawn.length === numbers.length;

  const generateRandomNumber = () => {
    if (isDisabled || isFinished) return;
    setIsDisabled(true);
    setFadeOut(true);

    if (isLastDraw) {
      setTimeout(() => {
        setIsFinished(true);
        setFadeOut(false);
        setIsDisabled(false);
      }, 900);
      return;
    }

    setTimeout(() => {
      const remaining = numbers.filter((number) => !drawn.includes(number));
      const next = remaining[Math.floor(Math.random() * remaining.length)];
      setDrawn([...drawn, next]);
      setFadeOut(false);
    }, 900);

    if (drawn.length < numbers.length - 1) {
      setTimeout(() => setIsDisabled(false), 2000);
    }
  };

  const resetState = () => {
    if (isDisabled) return;
    setDrawn([]);
    setIsFinished(false);
    setIsDisabled(true);
    setTimeout(() => setIsDisabled(false), 1000);
  };

  return {
    randomNumber: drawn[drawn.length - 1] ?? null,
    pastNumbers: isFinished ? drawn : drawn.slice(0, -1),
    isDisabled,
    onRevealEnd: isLastDraw && !fadeOut ? () => setIsDisabled(false) : undefined,
    fadeOut,
    isStarted: fadeOut || drawn.length > 0,
    isFinished,
    generateRandomNumber,
    resetState,
  };
}
