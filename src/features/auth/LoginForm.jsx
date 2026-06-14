import { useState } from "react";

import {
  TextField,
  Button,
  Stack,
  Alert,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { authService } from "../../services/authService";

import { useAuthStore } from "../../store/authStore";

export default function LoginForm() {
  const navigate = useNavigate();

  const loginStore =
    useAuthStore((state) => state.login);

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await authService.login(
          username,
          password
        );

      loginStore(response.data);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        <TextField
          label="Usuario"
          fullWidth
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <TextField
          label="Contraseña"
          type="password"
          fullWidth
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <Button
          variant="contained"
          size="large"
          type="submit"
        >
          Ingresar
        </Button>
      </Stack>
    </form>
  );
}