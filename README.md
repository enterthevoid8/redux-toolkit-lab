# Redux Toolkit Lab

A working React + Vite app that demonstrates frequent and popular Redux Toolkit concepts in practical UI examples.

## Run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Concepts Covered

- `Provider`
- `configureStore`
- `combineReducers`
- `createSlice`
- generated action creators
- reducers using Immer-style mutable syntax
- `prepare` callback
- `useSelector`
- `useDispatch`
- derived selectors with `createSelector`
- async requests with `createAsyncThunk`
- `extraReducers` builder syntax
- normalized state with `createEntityAdapter`
- RTK Query with `createApi`
- RTK Query generated query hooks
- RTK Query generated mutation hooks
- `skip`, `refetch`, loading/error states
- listener middleware with `createListenerMiddleware`
- matcher utilities with `isAnyOf`
- optimistic update + rollback
- localStorage persistence pattern
- global UI state pattern
- auth state pattern
- cart state pattern
- notification/toast pattern
- reset whole store pattern
- Redux DevTools support

## Folder Structure

```txt
src/
  app/
    store.js
    listenerMiddleware.js
    localStorage.js
  features/
    counter/
    todos/
    users/
    products/
    cart/
    auth/
    ui/
    notifications/
    posts/
  components/
```

## Notes

Some demos use public APIs:

- `https://jsonplaceholder.typicode.com`
- `https://dummyjson.com`

If your internet is off, async/API sections will show error or loading states, but local Redux demos will still work.
