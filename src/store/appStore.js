import { create } from 'zustand';
import * as api from '../services/api';

const useAppStore = create((set, get) => ({
  // ─── Auth State ───
  isAuthenticated: api.isLoggedIn(),
  user: {
    name: 'Alexander',
    avatar: '',
    streak: { current: 12, longest: 12 },
    progress: {},
  },
  authLoading: false,
  authError: null,

  // ─── UI State ───
  sidebarOpen: true,

  // ─── Dashboard State ───
  dashboardData: null,

  // ─── Auth Actions ───
  login: async (email, password) => {
    set({ authLoading: true, authError: null });
    try {
      const data = await api.login(email, password);
      set({
        isAuthenticated: true,
        user: data.user,
        authLoading: false,
      });
      return data;
    } catch (error) {
      set({ authError: error.message, authLoading: false });
      throw error;
    }
  },

  signup: async (name, email, password) => {
    set({ authLoading: true, authError: null });
    try {
      const data = await api.signup(name, email, password);
      set({
        isAuthenticated: true,
        user: data.user,
        authLoading: false,
      });
      return data;
    } catch (error) {
      set({ authError: error.message, authLoading: false });
      throw error;
    }
  },

  logout: () => {
    api.logout();
    set({
      isAuthenticated: false,
      user: { name: '', avatar: '', streak: { current: 0, longest: 0 }, progress: {} },
      dashboardData: null,
    });
  },

  // ─── Fetch user profile ───
  fetchUser: async () => {
    try {
      const data = await api.getMe();
      set({ user: data.user, isAuthenticated: true });
    } catch {
      set({ isAuthenticated: false });
    }
  },

  // ─── Dashboard ───
  fetchDashboard: async () => {
    try {
      const data = await api.getDashboard();
      set({ dashboardData: data });
      return data;
    } catch (error) {
      console.error('Dashboard fetch error:', error);
    }
  },

  // ─── UI ───
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));

export default useAppStore;
