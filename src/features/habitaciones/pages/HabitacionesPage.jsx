import { useState } from "react";

import {
  Typography,
  Box,
  Grid,
} from "@mui/material";

import HabitacionesTable
from "../components/HabitacionesTable";

import HabitacionDetail
from "../components/HabitacionDetail";

export default function HabitacionesPage() {

  const [selectedRoom,
    setSelectedRoom] =
    useState(null);

  return (
    <Box>

      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Asignación de Habitaciones
      </Typography>

      <Grid container spacing={3}>

        <Grid size={12}>
          <HabitacionesTable
            onSelectRoom={
              setSelectedRoom
            }
          />
        </Grid>

        <Grid size={12}>
          <HabitacionDetail
            room={selectedRoom}
          />
        </Grid>

      </Grid>

    </Box>
  );
}