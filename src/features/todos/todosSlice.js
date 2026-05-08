import { createSlice, nanoid, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 'todo-1', text: 'Learn configureStore', completed: true, priority: 'high' },
    { id: 'todo-2', text: 'Use createSlice', completed: false, priority: 'medium' },
    { id: 'todo-3', text: 'Try optimistic updates', completed: false, priority: 'low' },
  ],
  filter: 'all',
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text, priority = 'medium') => ({
        payload: {
          id: nanoid(),
          text,
          priority,
          completed: false,
        },
      }),
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((item) => !item.completed);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, setFilter, clearCompleted } = todosSlice.actions;
export const selectTodos = (state) => state.todos.items;
export const selectTodoFilter = (state) => state.todos.filter;

export const selectFilteredTodos = createSelector(
  [selectTodos, selectTodoFilter],
  (items, filter) => {
    if (filter === 'active') return items.filter((todo) => !todo.completed);
    if (filter === 'completed') return items.filter((todo) => todo.completed);
    return items;
  }
);

export const selectTodoStats = createSelector([selectTodos], (items) => ({
  total: items.length,
  completed: items.filter((todo) => todo.completed).length,
  active: items.filter((todo) => !todo.completed).length,
}));

export default todosSlice.reducer;
