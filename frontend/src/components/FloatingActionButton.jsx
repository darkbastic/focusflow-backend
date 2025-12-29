import { ActionIcon } from "@mantine/core";

const FloatingActionButton = ({ onClick }) => {
  return (
    <div
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 1000,
      }}
    >
      <ActionIcon
        size={56}
        radius={999}
        variant="filled"
        onClick={onClick}
        style={{
          background: "linear-gradient(135deg, #4c6ef5, #7950f2)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.18)",
        }}
        aria-label="Crear nueva tarea"
      >
        <span style={{ fontSize: 26, fontWeight: 800, lineHeight: 1 }}>+</span>
      </ActionIcon>
    </div>
  );
};

export default FloatingActionButton;
