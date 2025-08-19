import { createSlice } from "@reduxjs/toolkit";


interface Todo {
  id: string;
  name: string;
  comment: boolean;
}

interface TodoState {
  todos: Todo[];
}

let initialState: TodoState = {
  todos: [],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    setTodos: (state, action) => {
      state.todos = action.payload;
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
  },
});

export const { setTodos } = todoSlice.actions;
export default todoSlice.reducer;
