export const rooms = [
  {
    id: 1,
    roomNumber: "101",
    resident: "María González",
    roomType: "Individual",
    roomPrice: 1200,
    services: [
      "Alimentación",
      "Lavandería",
      "Atención Médica",
    ],
    paymentStatus: "PAID",
    availability: "OCCUPIED",
    nextPayment: "2026-07-05",
  },

  {
    id: 2,
    roomNumber: "102",
    resident: "José Ramírez",
    roomType: "Compartida",
    roomPrice: 900,
    services: [
      "Alimentación",
      "Lavandería",
    ],
    paymentStatus: "PENDING",
    availability: "OCCUPIED",
    nextPayment: "2026-07-01",
  },

  {
    id: 3,
    roomNumber: "103",
    resident: null,
    roomType: "Individual",
    roomPrice: 1200,
    services: [],
    paymentStatus: null,
    availability: "AVAILABLE",
  },
];