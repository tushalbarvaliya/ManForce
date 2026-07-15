import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { type LeaveDataType, LeaveTypeList } from "../LeaveType.constant";

export type LeaveSliceState = {
	LeaveTypeList: LeaveDataType[];
};

const initialState: LeaveSliceState = {
	LeaveTypeList: LeaveTypeList,
};

export const MockData = createSlice({
	name: "leaveMockSlice",
	initialState,
	reducers: {
		updateList: (state, action: PayloadAction<LeaveDataType[]>) => {
			state.LeaveTypeList=action.payload;
		},

	},
});

export const { updateList } = MockData.actions;

export default MockData.reducer;
