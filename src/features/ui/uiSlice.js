import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  sidebarOpen: true,
  activeLesson: 'overview',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setActiveLesson: (state, action) => {
      state.activeLesson = action.payload;
    },
  },
});

export const { toggleTheme, toggleSidebar, setActiveLesson } = uiSlice.actions;
export const selectTheme = (state) => state.ui.theme;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectActiveLesson = (state) => state.ui.activeLesson;
export default uiSlice.reducer;
