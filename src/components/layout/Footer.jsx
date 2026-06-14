import {
  Box,
  Typography,
} from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 3,
        borderTop:
          "1px solid #E2E8F0",
        bgcolor: "#FFFFFF",
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        align="center"
      >
        Pangolin Frontend v1.0.0
        {" • "}
        © 2026
      </Typography>
    </Box>
  );
}