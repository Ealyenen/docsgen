import React from "react";
import "./input.css";

interface Props {
  label?: string;
  value?: string;
  onChange?: (e: string) => void;
}

const Input: React.FC<Props> = ({ label, value, onChange }) => {
  return (
    <>
      <div className="input">
        <label>{label}</label>
        <input
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
        />
      </div>
    </>
  );
};
export default Input;
