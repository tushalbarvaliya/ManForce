import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setAddworkerVisibility } from "./store/worker-slice";

const AddWorker = () => {
	const open = useAppSelector((state) => state.worker.isAddOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setAddworkerVisibility(false));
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

export default AddWorker;
