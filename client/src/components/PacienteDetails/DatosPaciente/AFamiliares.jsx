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

import { afamiliaresPaciente } from "../../../actions/pacientes";
import { PacienteAFamiliares } from "../../../constants/pacienteAFamiliares";

import CloseIcon from "@mui/icons-material/Close";
import useStyles from "./styles";
import useDictadoField from "../../../hooks/useDictadoField";
import DictadoButton from "../../DictadoButton";

const AFamiliares = ({ setBtnEstado, btnEstado }) => {
  const { paciente } = useSelector((state) => state.pacientes);
  const dispatch = useDispatch();
  const classes = useStyles();
  const [pacienteAFamiliares, setPacienteAFamiliares] = useState(
    paciente.antecedentes?.familiares || PacienteAFamiliares
  );
  const { id } = useParams();
  const [btnGrabar, setBtnGrabar] = useState(true);
  const dictadoNotas = useDictadoField({
    getValue: () => pacienteAFamiliares?.notas || "",
    setValue: (next) => {
      setPacienteAFamiliares({ ...pacienteAFamiliares, notas: next });
      setBtnGrabar(false);
    },
  });

  // Auto-guardar al modificar (debounce)
  useEffect(() => {
    if (btnGrabar || !pacienteAFamiliares) return;
    const timer = setTimeout(() => {
      dispatch(afamiliaresPaciente(pacienteAFamiliares, id));
      setBtnGrabar(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, [pacienteAFamiliares, btnGrabar, dispatch, id]);

  if (!paciente) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pacienteAFamiliares) {
      dispatch(afamiliaresPaciente(pacienteAFamiliares, id));
    }
    setBtnGrabar(true);
  };

  const handleChange = (e) => {
    e.preventDefault();
    setPacienteAFamiliares({
      ...pacienteAFamiliares,
      [e.target.name]: e.target.value,
    });
    setBtnGrabar(false);
  };

  const VerdaderoFalso = [
    {
      value: null,
      label: "",
    },
    {
      value: false,
      label: "NO",
    },
    {
      value: true,
      label: "SI",
    },
  ];

  return (
    <Paper className={classes.paper} elevation={6}>
      <form
        autoComplete="off"
        noValidate
        className={`${classes.root} ${classes.form}`}
        onSubmit={handleSubmit}
      >
        <div style={{ width: "100%", display: "flex", alignItems: "center" }}>
          <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>Antecedentes Familiares</Typography>
          <IconButton onClick={() => setBtnEstado({ ...btnEstado, btnAFamiliares: false })} aria-label="cerrar">
            <CloseIcon />
          </IconButton>
        </div>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1, sm: 2, md: 4 }}
          style={{ width: "100%" }}
        >
          <TextField
            select
            name="hta"
            value={pacienteAFamiliares?.hta}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="HTA"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="cardiaca"
            value={pacienteAFamiliares?.cardiaca}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="Cardíacas antes 55 años"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="dbt"
            value={pacienteAFamiliares?.dbt}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="DBT"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="acv"
            value={pacienteAFamiliares?.acv}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="ACV"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="celiaca"
            value={pacienteAFamiliares?.celiaca}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="Celíaca"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="drogas"
            value={pacienteAFamiliares?.drogas}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="Drogas"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="alcohol"
            value={pacienteAFamiliares?.alcohol}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="Alcohol"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>

          <TextField
            select
            name="depresion"
            value={pacienteAFamiliares?.depresion}
            onChange={handleChange}
            SelectProps={{
              native: true,
            }}
            helperText="Depresión"
          >
            {VerdaderoFalso.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>
        </Stack>

        <TextField
          variant="outlined"
          label="Cáncer en la familia"
          fullWidth
          name="cancer"
          value={pacienteAFamiliares?.cancer}
          onChange={handleChange}
        />

        <Stack direction="row" spacing={1} alignItems="center" style={{ width: "100%" }}>
          <TextField
            name="notas"
            variant="outlined"
            label="Notas"
            fullWidth
            rows={3}
            multiline
            inputRef={dictadoNotas.inputRef}
            value={pacienteAFamiliares?.notas}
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

export default AFamiliares;
