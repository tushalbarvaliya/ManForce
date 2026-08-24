import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type LeaveSliceState = {
	isLeaveTypeOpen: boolean;
};

const initialState: LeaveSliceState = {
	isLeaveTypeOpen: false,
};

export const settingSlice = createSlice({
	name: "settings",
	initialState,
	reducers: {
		setSettingsLeaveTypeVisibility: (state, action: PayloadAction<boolean>) => {
			state.isLeaveTypeOpen = action.payload;
		},
		toogleSettingsLeaveTypeVisibility: (state) => {
			state.isLeaveTypeOpen = !state.isLeaveTypeOpen;
		},
	},
});

export const {
	setSettingsLeaveTypeVisibility,
	toogleSettingsLeaveTypeVisibility,
} = settingSlice.actions;

export default settingSlice.reducer;
