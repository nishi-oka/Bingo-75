import "./Buttons.css";

export default function StartButton({ onClick, isDisabled }) {
  return (
    <div className="start-button">
      <button className="bingo-button" onClick={onClick} disabled={isDisabled}>
        PUSH
      </button>
    </div>
  );
}
