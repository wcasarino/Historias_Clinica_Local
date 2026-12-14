import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
  IconButton,
} from "@mui/material/";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { domicilioPaciente } from "../../../actions/pacientes";
import { PacienteDomicilio } from "../../../constants/pacienteDomicilio";

import CloseIcon from "@mui/icons-material/Close";
import useStyles from "./styles";
import useDictadoField from "../../../hooks/useDictadoField";
import DictadoButton from "../../DictadoButton";

const Domicilio = ({ setBtnEstado, btnEstado }) => {
  const { paciente } = useSelector((state) => state.pacientes);
  const dispatch = useDispatch();
  const classes = useStyles();
  const [pacienteDomicilio, setPacienteDomicilio] = useState(
    paciente?.domicilio || PacienteDomicilio
  );
  const { id } = useParams();
  const [btnGrabar, setBtnGrabar] = useState(true);

  const dictadoNotas = useDictadoField({
    getValue: () => pacienteDomicilio?.notas || "",
    setValue: (next) => {
      setPacienteDomicilio({ ...pacienteDomicilio, notas: next });
      setBtnGrabar(false);
    },
  });

  // Auto-guardar al modificar (debounce)
  useEffect(() => {
    if (btnGrabar || !pacienteDomicilio) return;
    const timer = setTimeout(() => {
      dispatch(domicilioPaciente(pacienteDomicilio, id));
      setBtnGrabar(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, [pacienteDomicilio, btnGrabar, dispatch, id]);

  if (!paciente) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pacienteDomicilio) {
      dispatch(domicilioPaciente(pacienteDomicilio, id));
    }
    setBtnGrabar(true);
  };

  const handleChange = (e) => {
    e.preventDefault();
    setPacienteDomicilio({
      ...pacienteDomicilio,
      [e.target.name]: e.target.value,
    });
    setBtnGrabar(false);
  };

  return (
    <Paper className={classes.paper} elevation={6}>
      <form
        autoComplete="off"
        noValidate
        className={`${classes.root} ${classes.form}`}
        onSubmit={handleSubmit}
      >
        <div style={{ width: "100%", display: "flex", alignItems: "center" }}>
          <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>Datos del Domicilio</Typography>
          <IconButton onClick={() => setBtnEstado({ ...btnEstado, btnDomicilio: false })} aria-label="cerrar">
            <CloseIcon />
          </IconButton>
        </div>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1, sm: 2, md: 4 }}
          style={{ width: "100%" }}
        >
          <TextField
            name="calle"
            variant="outlined"
            label="Calle"
            fullWidth
            value={pacienteDomicilio?.calle}
            onChange={handleChange}
          />
          <TextField
            name="barrio"
            variant="outlined"
            label="Barrio"
            fullWidth
            value={pacienteDomicilio?.barrio}
            onChange={handleChange}
          />
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1, sm: 2, md: 4 }}
          style={{ width: "100%" }}
        >
          <TextField
            name="departamento"
            variant="outlined"
            label="Departamento"
            fullWidth
            value={pacienteDomicilio?.departamento}
            onChange={handleChange}
          />
          <TextField
            name="telefono"
            variant="outlined"
            label="Teléfono"
            fullWidth
            value={pacienteDomicilio?.telefono}
            onChange={handleChange}
          />
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" style={{ width: "100%" }}>
        <TextField
          name="notas"
                    inputRef={dictadoNotas.inputRef}
          variant="outlined"
          label="Notas"
          fullWidth
          rows={3}
          multiline
          value={pacienteDomicilio?.notas}
          onChange={handleChange}
        />
          <DictadoButton
            listening={dictadoNotas.listening}
            onClick={dictadoNotas.toggle}
            label="notas"
          />
        </Stack>


      </form>
      <Divider style={{ margin: 10 }} />
    </Paper>
  );
};

export default Domicilio;
