import { useState } from "react";

export default function useBingo() {
  const [randomNumber, setRandomNumber] = useState(null);
  const [pastNumbers, setPastNumbers] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const generateRandomNumber = () => {
    if (isDisabled) return;
    if (!isStarted) setIsStarted(true);

    setIsDisabled(true);
    setFadeOut(true);

    setTimeout(() => {
      setPastNumbers((prevNumbers) => {
        const updatedNumbers =
          randomNumber !== null ? [...prevNumbers, randomNumber] : prevNumbers;

        if (updatedNumbers.length >= 75) {
          setRandomNumber(null);
          return updatedNumbers;
        }

        let number;
        do {
          number = Math.floor(Math.random() * 75) + 1;
        } while (updatedNumbers.includes(number));

        setRandomNumber(number);
        return updatedNumbers;
      });

      setFadeOut(false);
    }, 900);

    setTimeout(() => {
      setIsDisabled(false);
    }, 2000);
  };

  const resetState = () => {
    if (isDisabled) return;

    setRandomNumber(null);
    setPastNumbers([]);
    setFadeOut(false);
    setIsStarted(false);
    setIsDisabled(true);

    setTimeout(() => {
      setIsDisabled(false);
    }, 1000);
  };

  return {
    randomNumber,
    pastNumbers,
    isDisabled,
    fadeOut,
    isStarted,
    generateRandomNumber,
    resetState,
  };
}
