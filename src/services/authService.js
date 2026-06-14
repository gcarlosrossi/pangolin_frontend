import api from "./api";
import { users } from "../mocks/users";

export const authService = {

  async login(username, password) {

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (!user) {
      throw new Error("Usuario o contraseña incorrectos");
    }

    return api.post({
      token: "mock-jwt-token",
      user,
    });
  },

};