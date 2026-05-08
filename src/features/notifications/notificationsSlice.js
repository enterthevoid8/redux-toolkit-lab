import { createSlice, nanoid } from '@reduxjs/toolkit';

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: [],
  reducers: {
    addNotification: {
      reducer: (state, action) => {
        state.unshift(action.payload);
        if (state.length > 5) state.pop();
      },
      prepare: ({ type = 'info', message }) => ({
        payload: {
          id: nanoid(),
          type,
          message,
          createdAt: new Date().toLocaleTimeString(),
        },
      }),
    },
    removeNotification: (state, action) => state.filter((item) => item.id !== action.payload),
    clearNotifications: () => [],
  },
});

export const { addNotification, removeNotification, clearNotifications } = notificationsSlice.actions;
export const selectNotifications = (state) => state.notifications;
export default notificationsSlice.reducer;
