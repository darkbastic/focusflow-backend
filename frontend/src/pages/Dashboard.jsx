import DashboardNavbar from "../components/DashboardNavbar";
import { Container, Skeleton, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import TaskModal from "../components/TaskModal";
import FloatingActionButton from "../components/FloatingActionButton";
import {
  createTask,
  getTask,
  updateTask,
  deleteTask,
} from "../services/taskService";
import TaskCard from "../components/TaskCard";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await getTask();
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (taskData) => {
    await createTask(taskData.title, taskData.description);
    await loadTasks();
  };

  const handleToggleCompleted = async (taskId, checked) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: checked } : t))
    );
    try {
      await updateTask(taskId, { completed: checked });
    } catch (error) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, completed: !checked } : t))
      );
      alert(error?.response?.data?.error || "No se pudo actualizar la tarea");
    }
  };

  const handleDeleteTask = async (taskId) => {
    const prev = tasks;
    setTasks((t) => t.filter((x) => x.id !== taskId));
    try {
      await deleteTask(taskId);
    } catch (error) {
      setTasks(prev);
      console.error(
        error?.response?.data?.error || "No se pudo eliminar la tarea"
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f6f7f9",
      }}
    >
      <DashboardNavbar />
      <Container size="xs" px="md" py="md">
        <Stack gap="md">
          {loading ? (
            <>
              <Skeleton height={80} radius="md" />
              <Skeleton height={80} radius="md" />
              <Skeleton height={80} radius="md" />
            </>
          ) : tasks.length === 0 ? (
            <Text size="sm" c="dimmed">
              No tienes tareas aún. Crea una con el botón +
            </Text>
          ) : (
            tasks.map((t) => (
              <TaskCard
                key={t.id}
                task={t}
                onToggle={handleToggleCompleted}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </Stack>
      </Container>
      <FloatingActionButton onClick={open} />
      <TaskModal opened={opened} onClose={close} onSubmit={handleCreateTask} />
    </div>
  );
};

export default Dashboard;
