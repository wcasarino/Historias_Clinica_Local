import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import StopIcon from "@mui/icons-material/Stop";

const DictadoButton = ({ listening, onClick, label = "Dictar" }) => (
  <Tooltip title={listening ? "Detener dictado" : "Dictar"}>
    <IconButton
      color={listening ? "error" : "primary"}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      aria-label={listening ? `Detener dictado ${label}` : `Dictar ${label}`}
      size="small"
    >
      {listening ? <StopIcon /> : <MicIcon />}
    </IconButton>
  </Tooltip>
);

export default DictadoButton;