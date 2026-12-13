import React from "react";
import "./PreNumber.css";

const PreNumber = ({ numbers }) => {
  return (
    <div className="number-container">
      <h3>今まで出た数字</h3>
      <div className="number-grid">
        {numbers.map((number) => (
          <div className="number-item" key={number}>
            {number}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreNumber;
