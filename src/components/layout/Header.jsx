import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { useAuthStore } from "../../store/authStore";

export default function Header({
  setCollapsed,
}) {
  const user =
    useAuthStore((state) => state.user);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Toolbar>

        <IconButton
          onClick={() =>
            setCollapsed((prev) => !prev)
          }
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{
            ml: 2,
            fontWeight: 600,
            color: "#1E293B",
          }}
        >
          Pangolin
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton>
          <Badge
            badgeContent={3}
            color="error"
          >
            <NotificationsIcon />
          </Badge>
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            ml: 2,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "#3B5BFF",
            }}
          >
            {user?.fullName?.[0] || "A"}
          </Avatar>

          <Box ml={1}>
            <Typography
              variant="body2"
              fontWeight={600}
            >
              {user?.fullName ||
                "Administrador"}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {user?.role || "ADMIN"}
            </Typography>
          </Box>
        </Box>

      </Toolbar>
    </AppBar>
  );
}