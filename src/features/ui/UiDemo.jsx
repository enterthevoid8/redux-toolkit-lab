import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import { selectActiveLesson, selectSidebarOpen, selectTheme, setActiveLesson, toggleSidebar, toggleTheme } from './uiSlice';

const lessons = ['overview', 'slices', 'thunks', 'rtk-query', 'selectors', 'middleware'];

const lessonDetails = {
  overview:
    "Redux is useful for global UI state shared across distant components, such as theme, sidebar, modal state, and active tabs.",

  slices:
    "createSlice is the most common Redux Toolkit API. It creates reducer logic and action creators together.",

  thunks:
    "createAsyncThunk is used for async workflows like API calls. It helps manage loading, success, and error states.",

  "rtk-query":
    "RTK Query is used for server-state management, API fetching, caching, refetching, loading states, and mutations.",

  selectors:
    "Selectors are used to read and derive data from Redux state. Memoized selectors help avoid unnecessary recalculation.",

  middleware:
    "Middleware runs between dispatching an action and reaching the reducer. It is useful for logging, side effects, and listener logic."
};

export default function UiDemo() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const activeLesson = useSelector(selectActiveLesson);

  return (
    <Section
      title="7. UI Store: global UI preferences"
      concept="Use Redux for global UI state that multiple distant components may need, like theme, sidebar, or active lesson."
    >
      <div className="row">
        <button onClick={() => dispatch(toggleTheme())}>Theme: {theme}</button>
        <button onClick={() => dispatch(toggleSidebar())}>Sidebar: {sidebarOpen ? 'Open' : 'Closed'}</button>
      </div>
      <div className="tabs">
        {lessons.map((lesson) => (
          <button
            key={lesson}
            className={activeLesson === lesson ? 'active' : 'secondary'}
            onClick={() => dispatch(setActiveLesson(lesson))}
          >
            {lesson}
          </button>
        ))}
      </div>
      <div className="lesson-panel">
        <h3>Active Lesson: {activeLesson}</h3>
        <p>{lessonDetails[activeLesson]}</p>
      </div>
    </Section>
  );
}
