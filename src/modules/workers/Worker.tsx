import { Download, Eye, Pen, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { workerData } from "@/utils/workers.constant";
import AddWorker from "./AddWorker";
import { setAddworkerVisibility } from "./store/worker-slice";

const Worker = () => {
	const open = useAppSelector((state) => state.worker.isAddOpen);
	const dispatch = useAppDispatch();
	const onAddButtonClick = () => dispatch(setAddworkerVisibility(true));
	return (
		<div>
			<AddWorker />
			<Card>
				<CardHeader>
					<CardTitle>Workers</CardTitle>
					<CardAction className="space-x-3">
						<Button onClick={() => onAddButtonClick()}>
							<Plus />
							Add Workers
						</Button>
						<Button>
							<Download />
							Export Data
						</Button>
					</CardAction>
					<CardDescription>Find your workForce easily </CardDescription>
				</CardHeader>
				<CardContent className="space-y-1.5">
					<div className="flex gap-3">
						<Input placeholder="Search..." className="flex-1" />
						<Select defaultValue="all">
							<SelectTrigger className="w-45">
								<SelectValue placeholder="Select status" />
							</SelectTrigger>

							<SelectContent>
								<SelectItem value="all">All</SelectItem>
								<SelectItem value="Screening">Screening</SelectItem>
								<SelectItem value="Interview">Interview</SelectItem>
								<SelectItem value="Selected">Selected</SelectItem>
								<SelectItem value="Rejected">Rejected</SelectItem>
								<SelectItem value="Offer Sent">Offer Sent</SelectItem>
								<SelectItem value="Offer Accepted">Offer Accepted</SelectItem>
								<SelectItem value="Joined">Joined</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>First Name</TableHead>
								<TableHead>Last Name</TableHead>
								<TableHead>Email</TableHead>
								<TableHead>Phone Number</TableHead>
								<TableHead>Skills</TableHead>
								<TableHead>Experience</TableHead>
								<TableHead>Status</TableHead>
								<TableHead className="sticky right-0 bg-background">
									Action
								</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{workerData.map((item) => (
								<TableRow key={item.id}>
									<TableCell>{item.personalInfo.firstName}</TableCell>
									<TableCell>{item.personalInfo.lastName}</TableCell>
									<TableCell>{item.personalInfo.email}</TableCell>
									<TableCell>{item.personalInfo.phoneNumber}</TableCell>
									<TableCell>{item.professionalInfo.skills[0]}</TableCell>
									<TableCell>{item.professionalInfo.experience}</TableCell>
									<TableCell>{item.professionalInfo.status}</TableCell>
									<TableCell className="sticky right-0 bg-background">
										<Button
											variant="ghost"
											size="icon"
											className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
										>
											<Eye />
										</Button>
										<Button
											variant="ghost"
											size="icon"
											className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
										>
											<Pen />
										</Button>
										<Button
											variant="ghost"
											size="icon"
											className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
										>
											<Trash2 className="text-red-500" />
										</Button>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
};

export default Worker;
