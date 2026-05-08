import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import { login, logout, selectCurrentUser, selectIsAuthenticated } from './authSlice';

export default function AuthDemo() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return (
    <Section
      title="6. Auth: persisted state example"
      concept="Auth, cart, and UI state are saved to localStorage from store.subscribe. Reload the page to test persistence."
    >
      {isAuthenticated ? (
        <div className="detail-box">
          <h3>Welcome, {user.name}</h3>
          <p>{user.role}</p>
          <button className="danger" onClick={() => dispatch(logout())}>Logout</button>
        </div>
      ) : (
        <button
          onClick={() =>
            dispatch(
              login({
                user: { name: 'Lalit Saini', role: 'Senior Software Engineer' },
                token: 'demo-token-123',
              })
            )
          }
        >
          Login as demo user
        </button>
      )}
    </Section>
  );
}
