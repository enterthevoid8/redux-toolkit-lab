import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { addToCart, removeFromCart, clearCart } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';
import { login, logout } from '../features/auth/authSlice';

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  matcher: isAnyOf(addToCart, removeFromCart, clearCart),
  effect: async (action, listenerApi) => {
    listenerApi.dispatch(
      addNotification({
        type: 'info',
        message: `Cart action: ${action.type}`,
      })
    );
  },
});

listenerMiddleware.startListening({
  matcher: isAnyOf(login, logout),
  effect: async (action, listenerApi) => {
    listenerApi.dispatch(
      addNotification({
        type: action.type.endsWith('login') ? 'success' : 'warning',
        message: action.type.endsWith('login') ? 'Logged in successfully' : 'Logged out',
      })
    );
  },
});
