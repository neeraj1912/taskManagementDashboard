import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./features/tasksSlice.js";
import themeReducer from "./features/themeSlice.js";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    theme: themeReducer
  }
});