import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const cards = [
  {
    title: "Habitaciones",
    value: 120,
  },
  {
    title: "Disponibles",
    value: 35,
  },
  {
    title: "Ocupadas",
    value: 85,
  },
  {
    title: "Pagos Pendientes",
    value: 12,
  },
];

export default function HomePage() {
  return (
    <>
      <Typography
        variant="h4"
        mb={3}
        fontWeight={700}
      >
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid
            item
            xs={12}
            md={3}
            key={card.title}
          >
            <Card>
              <CardContent>
                <Typography
                  color="text.secondary"
                >
                  {card.title}
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight={700}
                >
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}