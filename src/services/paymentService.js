import api from "./api";
import { payments } from "../mocks/payments";

export const paymentService = {

  async getPayments() {
    return api.get(payments);
  },

};