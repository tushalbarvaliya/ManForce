import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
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
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setAddWorkerVisibility } from "./store/worker-slice";

// ---------- Validation Schema ----------
const workerSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	email: z.string().email("Enter a valid email address"),
	phoneNumber: z
		.string()
		.regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),
	panNumber: z
		.string()
		.regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Enter a valid PAN number"),
	aadharCardNumber: z
		.string()
		.regex(/^\d{12}$/, "Aadhar number must be 12 digits"),
	residentialAddress: z.string().min(5, "Address is required"),
	state: z.string().min(1, "State is required"),
	nationality: z.string().min(1, "Nationality is required"),
	passportNumber: z
		.string()
		.regex(
			/^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/,
			"Enter a valid passport number",
		)
		.optional()
		.or(z.literal("")),
});

type WorkerFormValues = z.infer<typeof workerSchema>;

const indianStates = [
	"Andhra Pradesh",
	"Arunachal Pradesh",
	"Assam",
	"Bihar",
	"Chhattisgarh",
	"Goa",
	"Gujarat",
	"Haryana",
	"Himachal Pradesh",
	"Jharkhand",
	"Karnataka",
	"Kerala",
	"Madhya Pradesh",
	"Maharashtra",
	"Manipur",
	"Meghalaya",
	"Mizoram",
	"Nagaland",
	"Odisha",
	"Punjab",
	"Rajasthan",
	"Sikkim",
	"Tamil Nadu",
	"Telangana",
	"Tripura",
	"Uttar Pradesh",
	"Uttarakhand",
	"West Bengal",
	"Delhi",
	"Jammu and Kashmir",
	"Ladakh",
	"Chandigarh",
];

const AddWorker = () => {
	const open = useAppSelector((state) => state.worker.isAddOpen);
	const dispatch = useAppDispatch();
	const onCloseHandler = () => dispatch(setAddWorkerVisibility(false));

	const form = useForm<WorkerFormValues>({
		resolver: zodResolver(workerSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			phoneNumber: "",
			panNumber: "",
			aadharCardNumber: "",
			residentialAddress: "",
			state: "",
			nationality: "",
			passportNumber: "",
		},
	});

	const onSubmit = (values: WorkerFormValues) => {
		console.log("Worker form submitted:", values);
		// dispatch your create-worker action here
		form.reset();
		onCloseHandler();
	};

	return (
		<Dialog
			open={open}
			onOpenChange={() => {
				onCloseHandler();
				form.reset();
			}}
		>
			<DialogContent className="bg-background text-black border border-black sm:max-w-150 max-h-[85vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle className="text-primary">Add Worker</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"
					>
						<FormField
							control={form.control}
							name="firstName"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">First Name</FormLabel>
									<FormControl>
										<Input
											placeholder="John"
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">Last Name</FormLabel>
									<FormControl>
										<Input
											placeholder="Doe"
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">Email</FormLabel>
									<FormControl>
										<Input
											type="email"
											placeholder="john.doe@example.com"
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="phoneNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">Phone Number</FormLabel>
									<FormControl>
										<Input
											placeholder="9876543210"
											maxLength={10}
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="panNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">PAN Number</FormLabel>
									<FormControl>
										<Input
											placeholder="ABCDE1234F"
											maxLength={10}
											className="border-black focus-visible:ring-black text-primary uppercase"
											{...field}
											onChange={(e) =>
												field.onChange(e.target.value.toUpperCase())
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="aadharCardNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">
										Aadhar Card Number
									</FormLabel>
									<FormControl>
										<Input
											placeholder="123456789012"
											maxLength={12}
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="state"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">State</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger className="border-black text-primary focus:ring-black w-full">
												<SelectValue placeholder="Select a state" />
											</SelectTrigger>
										</FormControl>
										<SelectContent className="bg-white text-primary-foreground border-black">
											{indianStates.map((state) => (
												<SelectItem key={state} value={state}>
													{state}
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
							name="nationality"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-primary">Nationality</FormLabel>
									<FormControl>
										<Input
											placeholder="Indian"
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="passportNumber"
							render={({ field }) => (
								<FormItem className="sm:col-span-2">
									<FormLabel className="text-primary">
										Passport Number{" "}
										<span className="text-gray-500 text-xs">(optional)</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="A1234567"
											className="border-black focus-visible:ring-black text-primary uppercase"
											{...field}
											onChange={(e) =>
												field.onChange(e.target.value.toUpperCase())
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="residentialAddress"
							render={({ field }) => (
								<FormItem className="sm:col-span-2">
									<FormLabel className="text-primary">
										Residential Address
									</FormLabel>
									<FormControl>
										<Input
											placeholder="House No, Street, City, PIN"
											className="border-black focus-visible:ring-black text-primary"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<DialogFooter className="sm:col-span-2 flex justify-end gap-3 mt-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => {
									onCloseHandler();
									form.reset();
								}}
								className="border-black text-primary hover:bg-black hover:text-white"
							>
								Cancel
							</Button>
							<Button
								type="submit"
								className=" text-primary-foreground hover:bg-gray-800 hover:text-primary"
							>
								Add Worker
							</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default AddWorker;
