import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface DoneItem {
  id: string | number; 
  name: string;
  comment?: string;  
}

interface DoneState {
  done: DoneItem[];
}

const initialState: DoneState = {
  done: JSON.parse(localStorage.getItem("done") || "[]"),
};

const doneSlice = createSlice({
  name: "done",
  initialState,
  reducers: {
    addToDone: (state, action: PayloadAction<DoneItem>) => {
      state.done.push(action.payload);
      localStorage.setItem("done", JSON.stringify(state.done));
    },
    removeFromDone: (state, action: PayloadAction<string | number>) => {
      const idToRemove = action.payload;
      state.done = state.done.filter(
        (item) => item.id.toString() !== idToRemove.toString()
      );
      localStorage.setItem("done", JSON.stringify(state.done));
    },
  },
});

export const { addToDone, removeFromDone } = doneSlice.actions;
export default doneSlice.reducer;
