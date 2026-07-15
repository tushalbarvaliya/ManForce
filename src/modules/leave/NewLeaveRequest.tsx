import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setNewRequestVisibility } from "./store/leave-slice";

// ---------- Mock Data ----------
const employees = [
	{ id: "1", name: "Rajan Adhikari" },
	{ id: "2", name: "Bikash Tamang" },
	{ id: "3", name: "Suresh Murugan" },
	{ id: "4", name: "Prabin Karki" },
	{ id: "5", name: "Md. Hasan" },
	{ id: "6", name: "Anil Shrestha" },
];

const leaveTypes = [
	"Annual leave",
	"Compassionate leave",
	"Emergency leave",
	"Sick leave",
	"Unpaid leave",
];


const newRequestSchema = z
	.object({
		employeeId: z.string().min(1, "Please select an employee"),
		leaveType: z.string().min(1, "Please select a leave type"),
		fromDate: z.date({ error: "From date is required" }),
		toDate: z.date({ error: "To date is required" }),
		reason: z
			.string()
			.min(10, "Reason must be at least 10 characters")
			.max(500, "Reason must be under 500 characters"),
	})
	.refine((data) => data.toDate >= data.fromDate, {
		message: "To date cannot be before from date",
		path: ["toDate"],
	});

type NewRequestFormValues = z.infer<typeof newRequestSchema>;

const NewLeaveRequest = () => {
	const open = useAppSelector((state) => state.leave.isNewPrquesrIsOpen);
	const dispatch = useAppDispatch();

	const onOpenChangeHandler = (nextOpen: boolean) => {
		if (!nextOpen) {
			dispatch(setNewRequestVisibility(false));
		}
	};

	const form = useForm<NewRequestFormValues>({
		resolver: zodResolver(newRequestSchema),
		defaultValues: {
			employeeId: "",
			leaveType: "",
			reason: "",
		},
	});

	const onSubmit = (values: NewRequestFormValues) => {
		const payload = {
			...values,
			days:
				Math.round(
					(values.toDate.getTime() - values.fromDate.getTime()) /
						(1000 * 60 * 60 * 24),
				) + 1,
		};
		console.log("New leave request:", payload);
		// dispatch your create-leave-request action here
		form.reset();
		onOpenChangeHandler(false);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChangeHandler}>
			<DialogContent className="w-[95vw] sm:w-full sm:max-w-125 p-0 gap-0 overflow-hidden">
				<DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
					<DialogTitle>New leave request</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="flex flex-col"
					>
						<div className="px-6 py-4 space-y-4 max-h-[65vh] overflow-y-auto">
							<FormField
								control={form.control}
								name="employeeId"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Employee</FormLabel>
										<Select
											onValueChange={field.onChange}
											value={field.value}
										>
											<FormControl>
												<SelectTrigger className="w-full">
													<SelectValue placeholder="Select an employee" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{employees.map((employee) => (
													<SelectItem key={employee.id} value={employee.id}>
														{employee.name}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="leaveType"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Leave type</FormLabel>
										<Select
											onValueChange={field.onChange}
											value={field.value}
										>
											<FormControl>
												<SelectTrigger className="w-full">
													<SelectValue placeholder="Select leave type" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{leaveTypes.map((type) => (
													<SelectItem key={type} value={type}>
														{type}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<FormField
									control={form.control}
									name="fromDate"
									render={({ field }) => (
										<FormItem className="flex flex-col">
											<FormLabel>From date</FormLabel>
											<Popover>
												<PopoverTrigger asChild>
													<FormControl>
														<Button
															variant="outline"
															className={cn(
																"w-full justify-start text-left font-normal",
																!field.value && "text-muted-foreground",
															)}
														>
															<CalendarIcon className="h-4 w-4" />
															{field.value
																? field.value.toLocaleDateString("en-GB", {
																		day: "2-digit",
																		month: "short",
																		year: "numeric",
																	})
																: "Pick a date"}
														</Button>
													</FormControl>
												</PopoverTrigger>
												<PopoverContent className="w-auto p-0" align="start">
													<Calendar
														mode="single"
														selected={field.value}
														onSelect={field.onChange}
														disabled={(date) =>
															date < new Date(new Date().setHours(0, 0, 0, 0))
														}
														
													/>
												</PopoverContent>
											</Popover>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="toDate"
									render={({ field }) => (
										<FormItem className="flex flex-col">
											<FormLabel>To date</FormLabel>
											<Popover>
												<PopoverTrigger asChild>
													<FormControl>
														<Button
															variant="outline"
															className={cn(
																"w-full justify-start text-left font-normal",
																!field.value && "text-muted-foreground",
															)}
														>
															<CalendarIcon className="h-4 w-4" />
															{field.value
																? field.value.toLocaleDateString("en-GB", {
																		day: "2-digit",
																		month: "short",
																		year: "numeric",
																	})
																: "Pick a date"}
														</Button>
													</FormControl>
												</PopoverTrigger>
												<PopoverContent className="w-auto p-0" align="start">
													<Calendar
														mode="single"
														selected={field.value}
														onSelect={field.onChange}
														disabled={(date) => {
															const fromDate = form.getValues("fromDate");
															const minDate = fromDate ?? new Date(new Date().setHours(0, 0, 0, 0));
															return date < minDate;
														}}
														
													/>
												</PopoverContent>
											</Popover>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<FormField
								control={form.control}
								name="reason"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Reason</FormLabel>
										<FormControl>
											<Textarea
												placeholder="Briefly describe the reason for leave..."
												className="min-h-24 resize-none"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<DialogFooter className="px-6 py-4 border-t border-border">
							<Button
								type="button"
								variant="outline"
								onClick={() => onOpenChangeHandler(false)}
							>
								Cancel
							</Button>
							<Button type="submit">Submit request</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default NewLeaveRequest;