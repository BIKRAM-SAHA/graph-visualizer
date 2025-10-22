import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from ".";

export interface adjListState {
	value: number[][] | null;
}

const initialState: adjListState = {
	value: null,
};

export const adjListSlice = createSlice({
	name: "adjList",
	initialState,
	reducers: {
		change: (state, action: PayloadAction<number[][]>) => {
			state.value = action.payload;
		},
	},
});

export const selectAdjList = (state: RootState) => state.adjList.value;

export const { change } = adjListSlice.actions;

export default adjListSlice.reducer;
