import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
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
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setSettingsLeaveTypeVisibility } from "./store/settings-slice";

// ---------- Mock Data ----------
const initialLeaveTypes = [
	{ type: "NF", description: "This leave for national Holiday" },
	{ type: "GF", description: "This leave for national Holiday" },
	{ type: "BF", description: "This leave for national Holiday" },
	{ type: "NH", description: "This leave for national Holiday" },
];

// ---------- Validation Schema ----------
const leaveTypeSchema = z.object({
	type: z
		.string()
		.min(1, "Required")
		.max(6, "Max 6 characters")
		.regex(/^[A-Za-z0-9]+$/, "Letters/numbers only"),
	description: z.string().min(1, "Description is required"),
});

const leaveTypesFormSchema = z.object({
	leaveTypes: z.array(leaveTypeSchema).min(1, "Add at least one leave type"),
});

type LeaveTypesFormValues = z.infer<typeof leaveTypesFormSchema>;

const LeaveTypeModel = () => {
	const open = useAppSelector((state) => state.settings.isLeaveTypeOpen);
	const dispatch = useAppDispatch();

	const onOpenChangeHandler = (nextOpen: boolean) => {
		if (!nextOpen) {
			dispatch(setSettingsLeaveTypeVisibility(false));
		}
	};

	const form = useForm<LeaveTypesFormValues>({
		resolver: zodResolver(leaveTypesFormSchema),
		defaultValues: {
			leaveTypes: initialLeaveTypes,
		},
	});

	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "leaveTypes",
	});

	useEffect(() => {
		if (open) {
			form.reset({ leaveTypes: initialLeaveTypes });
		}
	}, [open, form]);

	const onSubmit = (values: LeaveTypesFormValues) => {
		console.log("Updated leave types:", values.leaveTypes);
		onOpenChangeHandler(false);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChangeHandler}>
			<DialogContent className="w-[95vw] sm:w-full sm:max-w-137.5 max-h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
				<DialogHeader className="px-6 pt-6 pb-4 border-b border-border shrink-0">
					<DialogTitle>Leave Types Settings</DialogTitle>
					<DialogDescription>
						Add, edit, or remove the leave types available to employees.
					</DialogDescription>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="flex-1 min-h-0 flex flex-col"
					>
						<div className="flex-1 min-h-0 overflow-y-auto px-6 py-4 space-y-3">
							{fields.length === 0 && (
								<p className="text-sm text-muted-foreground text-center py-6">
									No leave types added yet.
								</p>
							)}

							{fields.map((field, index) => (
								<div
									key={field.id}
									className="rounded-lg border border-border p-4 relative"
								>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										className="absolute top-2 right-2 h-7 w-7 text-destructive hover:text-destructive"
										onClick={() => remove(index)}
									>
										<Trash2 className="h-3.5 w-3.5" />
									</Button>

									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pr-8">
										<FormField
											control={form.control}
											name={`leaveTypes.${index}.type`}
											render={({ field: inputField }) => (
												<FormItem>
													<FormLabel>Type</FormLabel>
													<FormControl>
														<Input
															placeholder="NF"
															className="uppercase"
															{...inputField}
															onChange={(e) =>
																inputField.onChange(
																	e.target.value.toUpperCase(),
																)
															}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>

										<FormField
											control={form.control}
											name={`leaveTypes.${index}.description`}
											render={({ field: inputField }) => (
												<FormItem>
													<FormLabel>Description</FormLabel>
													<FormControl>
														<Input
															placeholder="This leave is for..."
															{...inputField}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>
								</div>
							))}

							<Button
								type="button"
								variant="outline"
								className="w-full"
								onClick={() => append({ type: "", description: "" })}
							>
								<Plus className="h-4 w-4" />
								Add leave type
							</Button>
						</div>

						<DialogFooter className="px-6 py-4 border-t border-border shrink-0">
							<Button
								type="button"
								variant="outline"
								onClick={() => onOpenChangeHandler(false)}
							>
								Cancel
							</Button>
							<Button type="submit">Save changes</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default LeaveTypeModel;