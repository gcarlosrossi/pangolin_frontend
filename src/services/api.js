const delay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const api = {

  async get(data) {
    await delay();

    return {
      data,
      status: 200,
    };
  },

  async post(data) {
    await delay();

    return {
      data,
      status: 200,
    };
  },

  async put(data) {
    await delay();

    return {
      data,
      status: 200,
    };
  },

  async delete() {
    await delay();

    return {
      status: 204,
    };
  },
};

export default api;