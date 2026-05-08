import { createAsyncThunk, createEntityAdapter, createSlice, createSelector } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter({
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState = usersAdapter.getInitialState({
  status: 'idle',
  error: null,
  selectedUserId: null,
});

export const fetchUsers = createAsyncThunk('users/fetchUsers', async (_, thunkApi) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch users');
    return await response.json();
  } catch (error) {
    return thunkApi.rejectWithValue(error.message || 'Something went wrong');
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    selectUser: (state, action) => {
      state.selectedUserId = action.payload;
    },
    clearSelectedUser: (state) => {
      state.selectedUserId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        usersAdapter.setAll(state, action.payload);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export const { selectUser, clearSelectedUser } = usersSlice.actions;
export const usersSelectors = usersAdapter.getSelectors((state) => state.users);
export const selectUsersStatus = (state) => state.users.status;
export const selectUsersError = (state) => state.users.error;
export const selectSelectedUserId = (state) => state.users.selectedUserId;
export const selectSelectedUser = createSelector(
  [usersSelectors.selectEntities, selectSelectedUserId],
  (entities, selectedUserId) => (selectedUserId ? entities[selectedUserId] : null)
);
export default usersSlice.reducer;
