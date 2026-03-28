import React, { useEffect, useRef, useState } from "react";
import "./colorPicker.css";
import { BlockPicker } from "react-color";
import { colors } from "./colors";

interface Props {
  label?: string;
  value?: string;
  onChange?: (e: string) => void;
}

const ColorPicker: React.FC<Props> = ({ label, value, onChange }) => {
  const wrapperRef: any = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: any) {
      // Если кликнули снаружи элемента, закрываем
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
        console.log("Клик вне элемента!");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const handleChangeComplete = (color: any) => {
    onChange && onChange(color.hex);
    setOpen(false);
  };

  const handleBlur = (e: React.FocusEvent) => {
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) {
      setOpen(false);
    }
  };

  return (
    <>
      <div className="color-picker">
        <label>
          {label} {value}
        </label>
        <div
          tabIndex={0}
          ref={wrapperRef}
          className="value"
          onClick={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          onBlur={handleBlur}
          style={{ background: value }}
          data-open={open}
        >
          <div className="popover" data-open={open}>
            <BlockPicker
              color={value}
              onChangeComplete={handleChangeComplete}
              colors={colors}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default ColorPicker;
