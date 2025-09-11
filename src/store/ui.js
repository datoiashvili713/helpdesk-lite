import { create } from "zustand";

export const useUI = create((set, get) => ({
  toasts: [],

  addToast: (toast) => {
    const id = Date.now() + Math.random();
    const timeoutId = setTimeout(() => {
      get().removeToast(id);
    }, 3000);

    set((state) => ({
      toasts: [...state.toasts, { id, timeoutId, ...toast }],
    }));
  },

  removeToast: (id) => {
    set((state) => {
      const toast = state.toasts.find((t) => t.id === id);
      if (toast?.timeoutId) {
        clearTimeout(toast.timeoutId);
      }
      return {
        toasts: state.toasts.filter((toast) => toast.id !== id),
      };
    });
  },
}));
