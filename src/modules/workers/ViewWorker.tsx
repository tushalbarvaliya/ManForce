import { TabsContent } from "@radix-ui/react-tabs";

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { WorkDataType } from "@/utils/workers.constant";
import { setViewWorkerVisibility } from "./store/worker-slice";

const ViewWorker = ({ item }: { item: WorkDataType | null }) => {
	const open = useAppSelector((state) => state.worker.isViewOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setViewWorkerVisibility(false));
	return (
		<Dialog open={open} onOpenChange={() => onCloseHandler()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>View Worker</DialogTitle>
				</DialogHeader>
				<Tabs defaultValue="Personal Info">
					<TabsList className="bg-background ">
						<TabsTrigger value="Personal Info">Personal Info</TabsTrigger>
						<TabsTrigger value="Professional Info">Professional Info</TabsTrigger>
						<TabsTrigger value="VISA Info">VISA INFO</TabsTrigger>
					</TabsList>
					<TabsContent value="Personal Info">
						{item?.id}
					</TabsContent>
					<TabsContent value="Professional Info">Professional Info</TabsContent>
					<TabsContent value="VISA Info">VISA INFO</TabsContent>
				</Tabs>
			</DialogContent>
		</Dialog>
	);
};

export default ViewWorker;
