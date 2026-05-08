import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetApp } from './app/store';
import AuthDemo from './features/auth/AuthDemo';
import CartDemo from './features/cart/CartDemo';
import CounterDemo from './features/counter/CounterDemo';
import NotificationsDemo from './features/notifications/NotificationsDemo';
import PostsDemo from './features/posts/PostsDemo';
import ProductsDemo from './features/products/ProductsDemo';
import TodosDemo from './features/todos/TodosDemo';
import UiDemo from './features/ui/UiDemo';
import UsersDemo from './features/users/UsersDemo';
import { selectTheme } from './features/ui/uiSlice';

const concepts = [
  'Provider + configureStore',
  'createSlice reducers/actions',
  'useSelector/useDispatch',
  'prepare callbacks',
  'createSelector derived data',
  'createAsyncThunk lifecycle',
  'extraReducers builder',
  'createEntityAdapter normalization',
  'RTK Query queries/mutations/cache',
  'listenerMiddleware side effects',
  'localStorage persistence',
  'optimistic update + rollback',
  'global UI/auth/cart patterns',
  'reset store pattern',
];

export default function App() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  return (
    <div className={`app ${theme}`}>
      <header className="hero">
        <div>
          <p className="eyebrow">React + Redux Toolkit Learning App</p>
          <h1>Redux Toolkit Lab</h1>
          <p>
            A working app that demonstrates frequent and popular Redux Toolkit use cases with small,
            practical examples.
          </p>
        </div>
        <button className="danger" onClick={() => dispatch(resetApp())}>Reset whole store</button>
      </header>

      <section className="concepts">
        {concepts.map((concept) => (
          <span key={concept}>{concept}</span>
        ))}
      </section>

      <main className="content">
        <CounterDemo />
        <TodosDemo />
        <UsersDemo />
        <ProductsDemo />
        <CartDemo />
        <AuthDemo />
        <UiDemo />
        <NotificationsDemo />
        <PostsDemo />
      </main>
    </div>
  );
}
