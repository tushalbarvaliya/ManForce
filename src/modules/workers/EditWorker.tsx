import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { WorkDataType } from "@/utils/workers.constant";
import { setEditWorkerVisibility } from "./store/worker-slice";

const EditWorker = ({ item }: { item: WorkDataType | null }) => {
	const open = useAppSelector((state) => state.worker.isEditOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setEditWorkerVisibility(false));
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

export default EditWorker;
