import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
};

export const useAuthStore = create(
  persist(
    (set) => ({
      ...initialState,

      /**
       * Login
       */
      login: ({ user, token }) =>
        set({
          user,
          token,
          isAuthenticated: true,
        }),

      /**
       * Logout
       */
      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        }),

      /**
       * Actualizar usuario
       */
      updateUser: (userData) =>
        set((state) => ({
          user: {
            ...state.user,
            ...userData,
          },
        })),

      /**
       * Loading global auth
       */
      setLoading: (loading) =>
        set({
          loading,
        }),

      /**
       * Cambiar token
       */
      setToken: (token) =>
        set({
          token,
        }),

      /**
       * Reset completo
       */
      reset: () =>
        set({
          ...initialState,
        }),
    }),
    {
      name: "pangolin-auth-storage",
    }
  )
);