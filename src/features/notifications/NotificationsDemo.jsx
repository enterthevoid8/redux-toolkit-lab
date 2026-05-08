import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import { addNotification, clearNotifications, removeNotification, selectNotifications } from './notificationsSlice';

export default function NotificationsDemo() {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);

  return (
    <Section
      title="8. Listener Middleware + Notifications"
      concept="listenerMiddleware reacts to dispatched actions like cart/auth changes and dispatches side-effect actions."
    >
      <div className="row">
        <button onClick={() => dispatch(addNotification({ type: 'success', message: 'Manual notification added' }))}>
          Add notification
        </button>
        <button className="secondary" onClick={() => dispatch(clearNotifications())}>Clear</button>
      </div>
      <ul className="list compact">
        {notifications.map((item) => (
          <li key={item.id} className={`notification ${item.type}`}>
            <span>{item.createdAt}</span>
            <strong>{item.message}</strong>
            <button className="ghost" onClick={() => dispatch(removeNotification(item.id))}>×</button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
