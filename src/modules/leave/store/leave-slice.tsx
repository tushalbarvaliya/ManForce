import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type LeaveSliceState = {
	isNewPrquesrIsOpen: boolean;
};

const initialState: LeaveSliceState = {
	isNewPrquesrIsOpen: false,
};

export const leaveSlice = createSlice({
	name: "leaveSlice",
	initialState,
	reducers: {
		setNewRequestVisibility: (state, action: PayloadAction<boolean>) => {
			state.isNewPrquesrIsOpen = action.payload;
		},
		toogleNewRequestVisibility: (state) => {
			state.isNewPrquesrIsOpen = !state.isNewPrquesrIsOpen;
		},
	},
});

export const {
	setNewRequestVisibility,
	toogleNewRequestVisibility,
} = leaveSlice.actions;

export default leaveSlice.reducer;
