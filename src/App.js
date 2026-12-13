import "./App.css";
import PreNumber from "./components/PreNumber/PreNumber";
import CurrentNumber from "./components/CurrentNumber/CurrentNumber";
import StartButton from "./components/Buttons/StartButton";
import ResetButton from "./components/Buttons/ResetButton";
import useBingo from "./hooks/useBingo";

export default function App() {
  const {
    randomNumber,
    pastNumbers,
    isDisabled,
    fadeOut,
    isStarted,
    isFinished,
    onRevealEnd,
    generateRandomNumber,
    resetState,
  } = useBingo();

  return (
    <div className="App">
      <div className="content">
        {!isFinished && (
          <>
            <CurrentNumber
              number={randomNumber}
              fadeOut={fadeOut}
              onRevealEnd={onRevealEnd}
            />
            <StartButton onClick={generateRandomNumber} isDisabled={isDisabled} />
          </>
        )}
        <ResetButton onClick={resetState} isDisabled={isDisabled} />
      </div>
      {isStarted && (
        <div className="fadeInPreNumber">
          <PreNumber numbers={pastNumbers} />
        </div>
      )}
    </div>
  );
}
