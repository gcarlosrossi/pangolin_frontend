import { useEffect, useState } from "react";

import {
  Paper,
  Chip,
} from "@mui/material";

import {
  DataGrid,
} from "@mui/x-data-grid";

import {
  roomService,
} from "../../../services/roomService";

export default function HabitacionesTable({
  onSelectRoom,
}) {

  const [rows, setRows] =
    useState([]);

  useEffect(() => {

    const load = async () => {

      const response =
        await roomService.getAllRooms();

      setRows(response.data);
    };

    load();

  }, []);

  const columns = [
    {
      field: "roomNumber",
      headerName: "Habitación",
      flex: 1,
    },

    {
      field: "resident",
      headerName: "Residente",
      flex: 1,
    },

    {
      field: "roomType",
      headerName: "Tipo",
      flex: 1,
    },

    {
      field: "paymentStatus",
      headerName: "Pago",
      flex: 1,

      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === "PAID"
              ? "success"
              : "warning"
          }
        />
      ),
    },

    {
      field: "availability",
      headerName: "Estado",
      flex: 1,

      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value ===
            "AVAILABLE"
              ? "success"
              : "primary"
          }
        />
      ),
    },
  ];

  return (
    <Paper sx={{ height: 500 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        onRowClick={(params) =>
          onSelectRoom(params.row)
        }
      />
    </Paper>
  );
}