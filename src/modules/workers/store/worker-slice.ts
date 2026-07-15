import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AddWorkerSliceState = {
	isAddOpen: boolean;
	isViewOpen: boolean;
	isDeleteOpen: boolean;
	isEditOpen: boolean;
};

const initialState: AddWorkerSliceState = {
	isAddOpen: false,
	isViewOpen: false,
	isDeleteOpen: false,
	isEditOpen: false,
};

export const AddworkerSlice = createSlice({
	name: "worker",
	initialState,
	reducers: {
		setAddWorkerVisibility: (state, action: PayloadAction<boolean>) => {
			state.isAddOpen = action.payload;
		},
		toogleAddWorkerVisibility: (state) => {
			state.isAddOpen = !state.isAddOpen;
		},
		setViewWorkerVisibility: (state, action: PayloadAction<boolean>) => {
			state.isViewOpen = action.payload;
		},
		toogleViewWorkerVisibility: (state) => {
			state.isViewOpen = !state.isViewOpen;
		},
		setDeleteWorkerVisibility: (state, action: PayloadAction<boolean>) => {
			state.isDeleteOpen = action.payload;
		},
		toogleDeleteWorkerVisibility: (state) => {
			state.isDeleteOpen = !state.isDeleteOpen;
		},
		setEditWorkerVisibility: (state, action: PayloadAction<boolean>) => {
			state.isEditOpen = action.payload;
		},
		toogleEditWorkerVisibility: (state) => {
			state.isEditOpen = !state.isEditOpen;
		},
	},
});

export const {
	setAddWorkerVisibility,
	toogleAddWorkerVisibility,
	setViewWorkerVisibility,
	toogleViewWorkerVisibility,
	setDeleteWorkerVisibility,
	toogleDeleteWorkerVisibility,
	setEditWorkerVisibility,
	toogleEditWorkerVisibility,
} = AddworkerSlice.actions;

export default AddworkerSlice.reducer;
