import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Box,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BedroomParentIcon from "@mui/icons-material/BedroomParent";
import PaymentsIcon from "@mui/icons-material/Payments";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

import SecurityIcon from "@mui/icons-material/Security";

import { useNavigate } from "react-router-dom";

const drawerWidth = 260;

export default function Sidebar({
  collapsed,
}) {
  const navigate = useNavigate();

  const menu = [
    {
      label: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard",
    },

    {
      label: "Habitaciones",
      icon: <BedroomParentIcon />,
      path: "/habitaciones",
    },

    {
      label: "Pagos",
      icon: <PaymentsIcon />,
      path: "/pagos",
    },

    {
      label: "Facturación",
      icon: <ReceiptLongIcon />,
      path: "/facturacion",
    },

    {
      label: "Reportes",
      icon: <AssessmentIcon />,
      path: "/reportes",
    },

    {
      label: "Configuración",
      icon: <SettingsIcon />,
      path: "/configuracion",
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? 80 : drawerWidth,

        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: collapsed
            ? 80
            : drawerWidth,

          boxSizing: "border-box",

          transition:
            "all 0.3s ease",

          borderRight:
            "1px solid #E2E8F0",
        },
      }}
    >
      <Box
        sx={{
          p: 3,
          textAlign: "center",
        }}
      >
        <SecurityIcon
          sx={{
            color: "#3B5BFF",
            fontSize: 40,
          }}
        />

        {!collapsed && (
          <>
            <Typography
              variant="h6"
              fontWeight={700}
            >
              Pangolin
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Senior Care
            </Typography>
          </>
        )}
      </Box>

      <Divider />

      <List>
        {menu.map((item) => (
          <ListItemButton
            key={item.label}
            onClick={() =>
              navigate(item.path)
            }
          >
            <ListItemIcon>
              {item.icon}
            </ListItemIcon>

            {!collapsed && (
              <ListItemText
                primary={item.label}
              />
            )}
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}