import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import {
  decrement,
  increment,
  incrementByAmount,
  resetCounter,
  selectCounterStep,
  selectCounterValue,
  setStep,
} from './counterSlice';

export default function CounterDemo() {
  const dispatch = useDispatch();
  const value = useSelector(selectCounterValue);
  const step = useSelector(selectCounterStep);

  return (
    <Section
      title="1. Basic Slice: Counter"
      concept="createSlice generates reducer + action creators. Reducers can look mutable because RTK uses Immer internally."
    >
      <div className="counter-value">{value}</div>
      <div className="row">
        <button onClick={() => dispatch(decrement())}>- step</button>
        <button onClick={() => dispatch(increment())}>+ step</button>
        <button onClick={() => dispatch(incrementByAmount(10))}>+10 payload</button>
        <button className="secondary" onClick={() => dispatch(resetCounter())}>Reset</button>
      </div>
      <label className="field">
        Step value
        <input type="number" value={step} onChange={(event) => dispatch(setStep(event.target.value))} />
      </label>
    </Section>
  );
}
