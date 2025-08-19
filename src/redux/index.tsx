import { configureStore } from "@reduxjs/toolkit";
import  todoReducer  from "./todoSlice";
import doneReducer from './doneSlice'
import pointsReducer from './pointsSlice'

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    done: doneReducer,
    points: pointsReducer,
  }
})

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;