import {
  Card,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Title,
} from "@mantine/core";
import { Alert } from "@mantine/core";
import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onRegister = async () => {
    try {
      setErrorMsg("");
      setLoading(true);
      await register(username, email, password);
    } catch (error) {
      const msg =
        error.response?.data?.error || "Error inesperado al registrar usuario";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8f9fa",
        padding: 16,
      }}
    >
      <Card
        shadow="md"
        radius="md"
        padding="xl"
        style={{ width: "100%", maxWidth: 380 }}
      >
        <Stack>
          <Title order={2} ta="center">
            Crear cuenta
          </Title>

          {errorMsg && (
            <Alert color="red" variant="light">
              {errorMsg}
            </Alert>
          )}

          <Text size="sm" c="dimmed" ta="center">
            Regístrate para comenzar
          </Text>

          <TextInput
            label="Nombre"
            placeholder="Tu nombre"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <TextInput
            label="Email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <PasswordInput
            label="Contraseña"
            placeholder="Contraseña segura"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            fullWidth
            radius="md"
            style={{
              background: "linear-gradient(135deg, #40c057, #12b886)",
            }}
            loading={loading}
            onClick={onRegister}
          >
            Registrarme
          </Button>

          <Text size="xs" ta="center" c="dimmed" onClick={() => navigate("/")}>
            ¿Ya tienes cuenta? Inicia sesión
          </Text>
        </Stack>
      </Card>
    </div>
  );
};

export default Register;
