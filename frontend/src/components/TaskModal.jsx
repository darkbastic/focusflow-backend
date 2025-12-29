import { useEffect, useRef, useState } from "react";
import {
  Modal,
  TextInput,
  Textarea,
  Stack,
  Button,
  Alert,
} from "@mantine/core";

const TaskModal = ({ opened, onClose, onSubmit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const timerRef = useRef(null);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setError(null);
    setSuccess(null);
    setLoading(false);
  };

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    resetForm();
    onClose();
  };

  useEffect(() => {
    if (!opened && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [opened]);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (!title.trim()) {
      setError("El título es obligatorio.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit?.({
        title: title.trim(),
        description: description.trim(),
      });

      setSuccess("Tarea creada con éxito");

      timerRef.current = setTimeout(() => {
        handleClose();
      }, 1200);
    } catch (err) {
      const msg =
        err?.response?.data?.error || err?.message || "Error al crear la tarea";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal opened={opened} onClose={handleClose} title="Nueva tarea" centered>
      <Stack>
        {error && (
          <Alert
            color="red"
            radius="md"
            withCloseButton
            onClose={() => setError(null)}
          >
            {error}
          </Alert>
        )}

        {success && (
          <Alert color="green" radius="md">
            {success}
          </Alert>
        )}

        <TextInput
          label="Título"
          placeholder="Ej: Estudiar 30 min"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />

        <Textarea
          label="Descripción"
          placeholder="Opcional"
          minRows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading}
        />

        <Button
          onClick={handleSubmit}
          loading={loading}
          disabled={loading || !!success}
        >
          Guardar
        </Button>
      </Stack>
    </Modal>
  );
};

export default TaskModal;
