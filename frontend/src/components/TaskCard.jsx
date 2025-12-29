import {
  Card,
  Group,
  Text,
  Checkbox,
  ActionIcon,
  Badge,
  Menu,
  Modal,
  Button,
} from "@mantine/core";
import { IconDotsVertical, IconTrash } from "@tabler/icons-react";
import { useState } from "react";

const TaskCard = ({ task, onToggle, onDelete }) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const formatDate = (iso) => {
    if (!iso) return "";
    const fixed = iso.endsWith("Z") ? iso : iso + "Z";
    const d = new Date(fixed);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleString();
  };

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      shadow="sm"
      style={{
        background: "white",
      }}
    >
      <Group align="flex-start" justify="space-between" wrap="nowrap">
        <Group align="flex-start" gap="sm" wrap="nowrap" style={{ flex: 1 }}>
          <Checkbox
            mt={2}
            checked={task.completed}
            onChange={(e) => onToggle?.(task.id, e.currentTarget.checked)}
            aria-label="Completar tarea"
          />

          <div style={{ flex: 1 }}>
            <Group gap="xs" mb={4} wrap="wrap">
              <Text fw={600} style={{ lineHeight: 1.2 }}>
                {task.title}
              </Text>

              {task.completed ? (
                <Badge variant="light" color="green" radius="sm">
                  Hecha
                </Badge>
              ) : (
                <Badge variant="light" color="gray" radius="sm">
                  Pendiente
                </Badge>
              )}
            </Group>

            {task.description ? (
              <Text size="sm" c="dimmed" lineClamp={2}>
                {task.description}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                Sin descripción
              </Text>
            )}

            <Text size="xs" c="dimmed" mt={8}>
              {formatDate(task.created_at)}
            </Text>
          </div>
        </Group>

        <Menu withinPortal position="bottom-end" shadow="md">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray" aria-label="Opciones">
              <IconDotsVertical size={18} />
            </ActionIcon>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item
              color="red"
              leftSection={<IconTrash size={16} />}
              onClick={() => setConfirmOpen(true)}
            >
              Eliminar
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
      <Modal
        opened={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Eliminar tarea"
        centered
      >
        <Text size="sm" mb="md">
          ¿Estás seguro que deseas eliminar esta tarea?
        </Text>

        <Group justify="flex-end">
          <Button variant="default" onClick={() => setConfirmOpen(false)}>
            Cancelar
          </Button>

          <Button
            color="red"
            onClick={() => {
              onDelete?.(task.id);
              setConfirmOpen(false);
            }}
          >
            Eliminar
          </Button>
        </Group>
      </Modal>
    </Card>
  );
};

export default TaskCard;
