import "./Buttons.css";

export default function ResetButton({ onClick, isDisabled }) {
  return (
    <div className="reset-button">
      <button className="bingo-button" onClick={onClick} disabled={isDisabled}>
        Reset
      </button>
    </div>
  );
}
