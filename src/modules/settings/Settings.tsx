import { Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useAppDispatch, useAppSelector } from "@/store/store";
import LeaveTypeModel from "./LeaveTypeModel";
import { setSettingsLeaveTypeVisibility } from "./store/settings-slice";

const Settings = () => {
	const dispatch = useAppDispatch();
	const LeaveEditHandler = () => dispatch(setSettingsLeaveTypeVisibility(true));
	const LeaveTypeList = useAppSelector((state) => state.MockData.LeaveTypeList);
	return (
		<>
			<LeaveTypeModel />
			<main className="grid grid-cols-3">
				<Card className="bg-card border-border">
					<CardHeader className="border-b border-border pb-4">
						<CardTitle className="text-foreground">Leave Settings</CardTitle>
						<CardDescription>
							Manage the leave types available to employees
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-2 space-x-3">
							{LeaveTypeList.map((item) => (
								<Tooltip key={item.type}>
									<TooltipTrigger>
										<Badge variant="outline" className="shrink-0 font-mono">
											{item.type}
										</Badge>
									</TooltipTrigger>
									<TooltipContent side={'top'}>
										<p>{item.description}</p>
									</TooltipContent>
								</Tooltip>
							))}
						</div>
					</CardContent>
					<CardFooter className="border-t border-border pt-4">
						<Button
							variant="outline"
							className="w-full"
							onClick={() => LeaveEditHandler()}
						>
							<Pencil className="h-4 w-4" />
							Edit
						</Button>
					</CardFooter>
				</Card>
			</main>
		</>
	);
};

export default Settings;
