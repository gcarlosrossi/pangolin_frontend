import {
  Card,
  CardContent,
  Grid,
  Typography,
  Divider,
  List,
  ListItem,
} from "@mui/material";

export default function HabitacionDetail({
  room,
}) {

  if (!room) {
    return (
      <Card>
        <CardContent>
          <Typography>
            Seleccione una habitación
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>

      <CardContent>

        <Typography
          variant="h5"
          fontWeight={700}
          gutterBottom
        >
          Habitación {room.roomNumber}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>

          <Grid size={4}>
            <Typography
              variant="h6"
              gutterBottom
            >
              Residente
            </Typography>

            <Typography>
              {room.resident}
            </Typography>

            <Typography>
              Tipo:
              {" "}
              {room.roomType}
            </Typography>
          </Grid>

          <Grid size={4}>
            <Typography
              variant="h6"
              gutterBottom
            >
              Servicios
            </Typography>

            <List dense>
              {room.services?.map(
                (service) => (
                  <ListItem
                    key={service}
                  >
                    {service}
                  </ListItem>
                )
              )}
            </List>
          </Grid>

          <Grid size={4}>
            <Typography
              variant="h6"
              gutterBottom
            >
              Pago
            </Typography>

            <Typography>
              Estado:
              {" "}
              {room.paymentStatus}
            </Typography>

            <Typography>
              Próximo Pago:
              {" "}
              {room.nextPayment}
            </Typography>

            <Typography
              fontWeight={700}
              mt={2}
            >
              S/
              {" "}
              {room.roomPrice}
            </Typography>
          </Grid>

        </Grid>

      </CardContent>

    </Card>
  );
}