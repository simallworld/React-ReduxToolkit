import { createSlice } from "@reduxjs/toolkit";

//Initial state of the counter
const initialState = {
  count: 0,
};

//Create a slice of the store
const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },

    decrement: (state) => {
      state.count -= 1;
    },
    incrementByAmount: (state, action) => {
      state.count += action.payload;
    },
  },
});

//Export the actions
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

//Export the reducer
export default counterSlice.reducer;
