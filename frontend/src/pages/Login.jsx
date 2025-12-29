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
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onLogin = async (email, password) => {
    try {
      setErrorMsg("");
      setLoading(true);
      const res = await login(email, password);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      const msg =
        error.response?.data?.error || "Error inesperado al registrar usuario";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");
  }, [navigate]);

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
            FocusFlow
          </Title>

          <Text size="sm" c="dimmed" ta="center">
            Inicia sesión para organizar tu día
          </Text>

          {errorMsg && (
            <Alert color="red" variant="light">
              {errorMsg}
            </Alert>
          )}

          <TextInput
            label="Email"
            placeholder="correo@ejemplo.com"
            radius="md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <PasswordInput
            label="Contraseña"
            placeholder="Tu contraseña"
            radius="md"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            fullWidth
            radius="md"
            size="md"
            style={{
              background: "linear-gradient(135deg, #4c6ef5, #7950f2)",
            }}
            loading={loading}
            onClick={() => onLogin(email, password)}
          >
            Entrar
          </Button>

          <Text
            size="xs"
            ta="center"
            c="dimmed"
            onClick={() => navigate("/register")}
          >
            ¿No tienes cuenta? Regístrate
          </Text>
        </Stack>
      </Card>
    </div>
  );
};

export default Login;
