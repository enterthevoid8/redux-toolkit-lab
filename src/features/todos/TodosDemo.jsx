import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import {
  addTodo,
  clearCompleted,
  removeTodo,
  selectFilteredTodos,
  selectTodoFilter,
  selectTodoStats,
  setFilter,
  toggleTodo,
} from './todosSlice';

export default function TodosDemo() {
  const dispatch = useDispatch();
  const todos = useSelector(selectFilteredTodos);
  const stats = useSelector(selectTodoStats);
  const filter = useSelector(selectTodoFilter);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text.trim(), priority));
    setText('');
  };

  return (
    <Section
      title="2. Todos: prepare callback + memoized selectors"
      concept="prepare builds a clean payload before reducer runs. createSelector derives filtered todos and stats efficiently."
    >
      <form className="row" onSubmit={handleSubmit}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Add todo" />
        <select value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div className="stats">
        <span>Total: {stats.total}</span>
        <span>Active: {stats.active}</span>
        <span>Completed: {stats.completed}</span>
      </div>

      <div className="row">
        {['all', 'active', 'completed'].map((item) => (
          <button
            key={item}
            className={filter === item ? 'active' : 'secondary'}
            onClick={() => dispatch(setFilter(item))}
          >
            {item}
          </button>
        ))}
        <button className="secondary" onClick={() => dispatch(clearCompleted())}>Clear completed</button>
      </div>

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id} className="list-item">
            <label>
              <input type="checkbox" checked={todo.completed} onChange={() => dispatch(toggleTodo(todo.id))} />
              <span className={todo.completed ? 'done' : ''}>{todo.text}</span>
            </label>
            <span className={`badge ${todo.priority}`}>{todo.priority}</span>
            <button className="danger" onClick={() => dispatch(removeTodo(todo.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
