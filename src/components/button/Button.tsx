import React from "react";
import "./button.css"

interface Props {
  children?: React.ReactNode;
  onClick?: (e: any) => void;
}

const Button: React.FC<Props> = ({ children, onClick }) => {
  return (
    <>
      <button className="btn" onClick={onClick && onClick}>{children}</button>
    </>
  );
};
export default Button;
