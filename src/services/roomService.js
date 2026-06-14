import api from "./api";
import { rooms } from "../mocks/rooms";

export const roomService = {

  async getAllRooms() {
    return api.get(rooms);
  },

  async getRoomById(id) {

    const room =
      rooms.find((r) => r.id === Number(id));

    return api.get(room);
  },

};