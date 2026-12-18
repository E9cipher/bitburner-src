import React, { useState } from "react";

import { CinematicLine } from "./CinematicLine";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export interface CinematicTextLine {
  text: string;
  renderText: (text: string) => React.ReactNode;
}

interface IProps {
  lines: (string | CinematicTextLine)[];
  additionalElement?: React.ReactElement;
  auto?: boolean;
  onDone?: () => void;
}

function getLineText(line: string | CinematicTextLine): string {
  return typeof line === "string" ? line : line.text;
}

function renderLine(line: string | CinematicTextLine, text: string): React.ReactNode {
  return typeof line === "string" ? text : line.renderText(text);
}

export function CinematicText(props: IProps): React.ReactElement {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);

  function advance(): void {
    const newI = i + 1;
    setI(newI);
    if (newI >= props.lines.length) {
      if (props.onDone && props.auto) props.onDone();
      setDone(true);
    }
  }

  return (
    <>
      {props.lines.slice(0, i).map((line, i) => (
        <Typography key={i}>{renderLine(line, getLineText(line))}</Typography>
      ))}
      {props.lines.length > i && (
        <CinematicLine
          key={i}
          text={getLineText(props.lines[i])}
          renderText={typeof props.lines[i] === "string" ? undefined : props.lines[i].renderText}
          onDone={advance}
        />
      )}
      {done && props.additionalElement}
      {!props.auto && props.onDone && done && <Button onClick={props.onDone}>Continue...</Button>}
    </>
  );
}
