import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from ".";

export interface graphDSState {
	headerArr: string[] | null;
	adjMatrix: string[][] | null;
}

const initialState: graphDSState = {
	headerArr: null,
	adjMatrix: null,
};

export const graphDSSlice = createSlice({
	name: "graphDS",
	initialState,
	reducers: {
		change: (state, action: PayloadAction<graphDSState>) => {
			console.log(action.payload);
			state.adjMatrix = action.payload.adjMatrix;
			state.headerArr = action.payload.headerArr;
		},
	},
});

export const selectGraphDS = (state: RootState) => state.graphDS;

export const { change } = graphDSSlice.actions;

export default graphDSSlice.reducer;
