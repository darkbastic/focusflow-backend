import { Group, Text, ActionIcon, Menu } from "@mantine/core";
import { useNavigate } from "react-router-dom";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Group
      justify="space-between"
      align="center"
      px="md"
      py="sm"
      style={{
        backgroundColor: "white",
        borderBottom: "1px solid #e9ecef",
      }}
    >
      <Text fw={700}>FocusFlow</Text>

      <Menu position="bottom-end" shadow="md">
        <Menu.Target>
          <ActionIcon size="lg" radius="md" variant="light">
            👤
          </ActionIcon>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Item color="red" onClick={handleLogout}>
            Cerrar sesión
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Group>
  );
};

export default DashboardNavbar;
