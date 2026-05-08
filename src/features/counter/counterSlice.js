import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
  step: 1,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += state.step;
    },
    decrement: (state) => {
      state.value -= state.step;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    setStep: (state, action) => {
      state.step = Number(action.payload) || 1;
    },
    resetCounter: () => initialState,
  },
});

export const { increment, decrement, incrementByAmount, setStep, resetCounter } = counterSlice.actions;
export const selectCounterValue = (state) => state.counter.value;
export const selectCounterStep = (state) => state.counter.step;
export default counterSlice.reducer;
