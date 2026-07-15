import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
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
				<Card className="">
					<CardHeader>
						<CardTitle>Leave Settings</CardTitle>
					</CardHeader>
					<CardContent>
						{LeaveTypeList.map((item) => (
							<p key={item.type}>
								{item.type} : {item.description}
							</p>
						))}
					</CardContent>
					<CardFooter>
						<Button onClick={() => LeaveEditHandler()}>Edit</Button>
					</CardFooter>
				</Card>
			</main>
		</>
	);
};

export default Settings;
