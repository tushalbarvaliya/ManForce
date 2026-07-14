import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AddWorkerSliceState = {
	isAddOpen: boolean;
};

const initialState: AddWorkerSliceState = {
	isAddOpen: false,
};

export const AddworkerSlice = createSlice({
	name: "add worker",
	initialState,
	reducers: {
		setAddworkerVisibility: (state, action: PayloadAction<boolean>) => {
			state.isAddOpen = action.payload;
		},
		toogleAddworkerVisibility: (state) => {
			state.isAddOpen = !state.isAddOpen;
		},
	},
});

export const { setAddworkerVisibility, toogleAddworkerVisibility } =
	AddworkerSlice.actions;

export default AddworkerSlice.reducer;
