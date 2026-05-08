import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import {
  clearSelectedUser,
  fetchUsers,
  selectSelectedUser,
  selectUser,
  selectUsersError,
  selectUsersStatus,
  usersSelectors,
} from './usersSlice';

export default function UsersDemo() {
  const dispatch = useDispatch();
  const users = useSelector(usersSelectors.selectAll);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);
  const selectedUser = useSelector(selectSelectedUser);

  return (
    <Section
      title="3. Async Thunk + Entity Adapter"
      concept="createAsyncThunk handles pending/fulfilled/rejected. createEntityAdapter normalizes data as ids + entities."
    >
      <div className="row">
        <button onClick={() => dispatch(fetchUsers())} disabled={status === 'loading'}>
          {status === 'loading' ? 'Loading...' : 'Fetch users'}
        </button>
        <button className="secondary" onClick={() => dispatch(clearSelectedUser())}>Clear selected</button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="grid two">
        <ul className="list compact">
          {users.map((user) => (
            <li key={user.id} className="list-item clickable" onClick={() => dispatch(selectUser(user.id))}>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </li>
          ))}
        </ul>
        <div className="detail-box">
          {selectedUser ? (
            <>
              <h3>{selectedUser.name}</h3>
              <p>{selectedUser.company?.name}</p>
              <p>{selectedUser.address?.city}</p>
            </>
          ) : (
            <p>Select a user to see derived detail from normalized state.</p>
          )}
        </div>
      </div>
    </Section>
  );
}
