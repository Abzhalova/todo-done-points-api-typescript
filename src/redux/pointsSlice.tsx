import { createSlice } from "@reduxjs/toolkit";

interface PointsState {
  points: number;
}

const initialState: PointsState = {
  points: Number(localStorage.getItem("points")) || 0,
};

const pointsSlice = createSlice({
  name: "points",
  initialState,
  reducers: {
    incrementPoints: (state) => {
      state.points += 1;
      localStorage.setItem("points", state.points.toString());
    },
    decrementPoints: (state) => {
      if (state.points > 0) {
        state.points -= 1;
        localStorage.setItem("points", state.points.toString());
      }
    },
  },
});

export const { incrementPoints, decrementPoints } = pointsSlice.actions;
export default pointsSlice.reducer;
