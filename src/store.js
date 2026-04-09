import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";

//Configure store with the reducer
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
