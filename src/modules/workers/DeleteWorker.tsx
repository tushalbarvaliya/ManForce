import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setDeleteWorkerVisibility } from "./store/worker-slice";

const DeleteWorker = () => {
	const open = useAppSelector((state) => state.worker.isDeleteOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setDeleteWorkerVisibility(false));
	return (
		<Dialog open={open} onOpenChange={() => onCloseHandler()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add Worker</DialogTitle>
				</DialogHeader>

				<h1>HI</h1>
			</DialogContent>
		</Dialog>
	);
};

export default DeleteWorker;
