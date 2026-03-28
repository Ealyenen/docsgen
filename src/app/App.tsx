import React, { useState } from "react";
import { buildHtml, download, downloadPdf } from "./download/download";
import Input from "../components/input/Input";
import "./styles.css";
import ColorPicker from "../components/colorPicker/ColorPicker";
import Button from "../components/button/Button";
import TextEditor from "../components/textEditor/TextEditor";
// import { colors } from "../components/colorPicker/colors";

const App: React.FC = () => {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [primaryCol, setPrimaryCol] = useState("#ff8a65");
  const [backgroundCol, setBackgroundCol] = useState("#f5f5f5");
  const [surfaceCol, setSurfaceCol] = useState("#f9fafc");
  const [backgroundSecondaryCol, setBackgroundSecondaryCol] =
    useState("#ffe8e0");
  const [backgroundOppositeCol, setBackgroundOppositeCol] = useState("#3d4550");
  const [textCol, setTextCol] = useState("#1f1f1f");
  const [secondaryTextCol, setSecondaryTextCol] = useState("#ffab90");

  const styles = () => {
    return {
      variables: {
        primary: primaryCol,
        background: backgroundCol,
        backgroundSecondary: backgroundSecondaryCol,
        backgroundOpposite: backgroundOppositeCol,
        surface: surfaceCol,
        text: textCol,
        secondaryText: secondaryTextCol,
        radius: "12px",
      },
      other: "",
    };
  };

  const handleDownload = () => {
    download({
      name: name,
      title: title,
      styles: styles(),
      content: content,
    });
  };

  const handleDownloadPdf = () => {
    downloadPdf({
      name: name,
      title: title,
      styles: styles(),
      content: content,
    });
  };

  return (
    <>
      <div className="app-wrap">
        {/* <div style={{ width: 440, display: "flex", flexWrap: "wrap" }}>
          {colors.map((item) => {
            return (
              <div
                key={item}
                style={{ width: 80, height: 80, background: item }}
              ></div>
            );
          })}
        </div> */}
        <div className="styles-params">
          <Input label="name" onChange={setName} />
          <Input label="title" onChange={setTitle} />
        </div>
        <div className="styles-params">
          <ColorPicker
            label="primary"
            value={primaryCol}
            onChange={setPrimaryCol}
          />
          <ColorPicker
            label="background"
            value={backgroundCol}
            onChange={setBackgroundCol}
          />
          <ColorPicker
            label="surface"
            value={surfaceCol}
            onChange={setSurfaceCol}
          />
          <ColorPicker
            label="bg secondary"
            value={backgroundSecondaryCol}
            onChange={setBackgroundSecondaryCol}
          />
          <ColorPicker
            label="bg opposite"
            value={backgroundOppositeCol}
            onChange={setBackgroundOppositeCol}
          />
          <ColorPicker label="text" value={textCol} onChange={setTextCol} />
          <ColorPicker
            label="secondaryText"
            value={secondaryTextCol}
            onChange={setSecondaryTextCol}
          />
        </div>
        <TextEditor label="content" value={content} onChange={setContent} />
        <div className="btn-wrap">
          <Button onClick={handleDownload}>Download</Button>
          <Button onClick={handleDownloadPdf}>Download pdf</Button>
        </div>
        <iframe
          style={{
            width: "100%",
            height: 400,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
          srcDoc={buildHtml({ content, styles: styles(), title, name: "" })}
        />
      </div>
    </>
  );
};
export default App;
