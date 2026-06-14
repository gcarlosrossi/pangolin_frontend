import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#F8FAFC",
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 5,
          width: 420,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          gutterBottom
        >
          Pangolin
        </Typography>

        <Typography
          color="text.secondary"
          mb={4}
        >
          Senior Care Platform
        </Typography>

        <LoginForm />
      </Paper>
    </Box>
  );
}