import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type LeaveSliceState = {
	isVieweOpen: boolean;
};

const initialState: LeaveSliceState = {
	isVieweOpen: false,
};

export const document = createSlice({
	name: "documentView",
	initialState,
	reducers: {
		setDocumentViewVisibility: (state, action: PayloadAction<boolean>) => {
			state.isVieweOpen = action.payload;
		},
		toogleDocumentViewVisibility: (state) => {
			state.isVieweOpen = !state.isVieweOpen;
		},
	},
});

export const {
	setDocumentViewVisibility,
	toogleDocumentViewVisibility,
} = document.actions;

export default document.reducer;
