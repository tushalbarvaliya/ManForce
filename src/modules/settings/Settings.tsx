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
import { useAppDispatch } from "@/store/store";
import LeaveTypeModel from "./LeaveTypeModel";
import { setSettingsLeaveTypeVisibility } from "./store/settings-slice";

const LeaveTypeList = [
	{ type: "NF", description: "This leave for national Holiday" },
	{ type: "GF", description: "This leave for national Holiday" },
	{ type: "BF", description: "This leave for national Holiday" },
	{ type: "NH", description: "This leave for national Holiday" },
];

const Settings = () => {
	const dispatch = useAppDispatch();
	const LeaveEditHandler = () => dispatch(setSettingsLeaveTypeVisibility(true));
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
						<div className="space-y-2">
							{LeaveTypeList.map((item) => (
								<div
									key={item.type}
									className="flex items-center justify-between gap-4 rounded-lg border border-border px-4 py-2.5"
								>
									<Badge variant="outline" className="shrink-0 font-mono">
										{item.type}
									</Badge>
									<p className="text-sm text-muted-foreground text-right">
										{item.description}
									</p>
								</div>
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
