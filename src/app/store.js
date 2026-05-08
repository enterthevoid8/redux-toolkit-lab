import { configureStore, combineReducers } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import todosReducer from '../features/todos/todosSlice';
import usersReducer from '../features/users/usersSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import uiReducer from '../features/ui/uiSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import { productsApi } from '../features/products/productsApi';
import { postsApi } from '../features/posts/postsApi';
import { listenerMiddleware } from './listenerMiddleware';
import { loadState, saveState } from './localStorage';

const rootReducer = combineReducers({
  counter: counterReducer,
  todos: todosReducer,
  users: usersReducer,
  cart: cartReducer,
  auth: authReducer,
  ui: uiReducer,
  notifications: notificationsReducer,
  [productsApi.reducerPath]: productsApi.reducer,
  [postsApi.reducerPath]: postsApi.reducer,
});

const appReducer = (state, action) => {
  if (action.type === 'app/reset') {
    return rootReducer(undefined, action);
  }
  return rootReducer(state, action);
};

export const store = configureStore({
  reducer: appReducer,
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(productsApi.middleware, postsApi.middleware),
  devTools: true,
});

store.subscribe(() => {
  saveState(store.getState());
});

export const resetApp = () => {
  store.dispatch({ type: 'app/reset' });
};
