import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { WorkDataType } from "@/utils/workers.constant";
import { setDeleteWorkerVisibility } from "./store/worker-slice";

const DeleteWorker = ({ item }: { item: WorkDataType | null }) => {
	const open = useAppSelector((state) => state.worker.isDeleteOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setDeleteWorkerVisibility(false));
	return (
		<Dialog open={open} onOpenChange={() => onCloseHandler()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle className="text-red-500">Delete Worker</DialogTitle>
				</DialogHeader>
				<DialogDescription className="space-y-2">
					<p>
						Are you sure you want to delete{" "}
						<span className="text-primary ">
							{item?.personalInfo.firstName} {item?.personalInfo.lastName} (
							{item?.professionalInfo.jobTitle})
						</span>
						?
					</p>
					<p>This action cannot be undone.</p>
					<DialogFooter className="mt-4">
						<Button onClick={() => onCloseHandler()}>Cancle</Button>
						<Button
							className="bg-red-600 hover:bg-red-500 text-white"
							onClick={() => onCloseHandler()}
						>
							<Trash2 />
							Delete
						</Button>
					</DialogFooter>
				</DialogDescription>
			</DialogContent>
		</Dialog>
	);
};

export default DeleteWorker;
