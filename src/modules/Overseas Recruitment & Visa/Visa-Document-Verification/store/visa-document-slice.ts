import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type LeaveSliceState = {
	isViewOpen: boolean;
};

const initialState: LeaveSliceState = {
	isViewOpen: false,
};

export const visaDocument = createSlice({
	name: "visa documentView",
	initialState,
	reducers: {
		setVisaDocumentViewVisibility: (state, action: PayloadAction<boolean>) => {
			state.isViewOpen = action.payload;
		},
		toggleVisaDocumentViewVisibility: (state) => {
			state.isViewOpen = !state.isViewOpen;
		},
	},
});

export const {
	setVisaDocumentViewVisibility,
	toggleVisaDocumentViewVisibility,
} = visaDocument.actions;

export default visaDocument.reducer;
