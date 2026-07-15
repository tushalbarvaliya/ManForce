import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Plus, Trash2, Upload } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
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
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { WorkDataType } from "@/utils/workers.constant";
import { setEditWorkerVisibility } from "./store/worker-slice";

// ---------- Validation Schema ----------
const visaSchema = z.object({
	contry: z.string().min(1, "Country is required"),
	duration: z.string().min(1, "Duration is required"),
	issueDate: z.string().min(1, "Issue date is required"),
	expiryDate: z.string().min(1, "Expiry date is required"),
	image: z.string().optional().or(z.literal("")),
});

const documentSchema = z.object({
	docName: z.string().min(1, "Document name is required"),
	docBase64: z.string().min(1, "Please upload a file"),
	docExtention: z.string().min(1, "File extension is required"),
});

const editWorkerSchema = z.object({
	personalInfo: z.object({
		firstName: z.string().min(1, "First name is required"),
		lastName: z.string().min(1, "Last name is required"),
		photo: z.string().optional().or(z.literal("")),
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
		passPortNumber: z.string().optional().or(z.literal("")),
	}),
	professionalInfo: z.object({
		experience: z.string().min(1, "Experience is required"),
		skills: z.string().min(1, "Add at least one skill"),
		specialization: z.string().min(1, "Add at least one specialization"),
		availability: z.string().min(1, "Availability is required"),
		company: z.string().min(1, "Company is required"),
		jobTitle: z.string().min(1, "Job title is required"),
		cv: z.string().optional().or(z.literal("")),
		status: z.string(),
	}),
	visaInfo: z.object({
		passportNumber: z.string().optional().or(z.literal("")),
		visa: z.array(visaSchema),
	}),
	documents: z.array(documentSchema),
});

type EditWorkerFormValues = z.infer<typeof editWorkerSchema>;

const indianStates = [
	"Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
	"Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
	"Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
	"Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
	"Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
	"Delhi", "Jammu and Kashmir", "Ladakh", "Chandigarh",
];

// Reads a File and returns its base64 string + extension
const fileToBase64 = (file: File): Promise<string> =>
	new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});

const EditWorker = ({ item }: { item: WorkDataType | null }) => {
	const open = useAppSelector((state) => state.worker.isEditOpen);
	const dispatch = useAppDispatch();

	const onOpenChangeHandler = (nextOpen: boolean) => {
		if (!nextOpen) {
			dispatch(setEditWorkerVisibility(false));
		}
	};

	const form = useForm<EditWorkerFormValues>({
		resolver: zodResolver(editWorkerSchema),
		defaultValues: {
			personalInfo: {
				firstName: "",
				lastName: "",
				photo: "",
				email: "",
				phoneNumber: "",
				panNumber: "",
				aadharCardNumber: "",
				residentialAddress: "",
				state: "",
				nationality: "",
				passPortNumber: "",
			},
			professionalInfo: {
				experience: "",
				skills: "",
				specialization: "",
				availability: "",
				company: "",
				jobTitle: "",
				cv: "",
				status: "Pending",
			},
			visaInfo: {
				passportNumber: "",
				visa: [],
			},
			documents: [],
		},
	});

	const {
		fields: visaFields,
		append: appendVisa,
		remove: removeVisa,
	} = useFieldArray({
		control: form.control,
		name: "visaInfo.visa",
	});

	const {
		fields: documentFields,
		append: appendDocument,
		remove: removeDocument,
		update: updateDocument,
	} = useFieldArray({
		control: form.control,
		name: "documents",
	});

	// Populate form once item data is available / changes
	useEffect(() => {
		if (!item) return;
		form.reset({
			personalInfo: { ...item.personalInfo },
			professionalInfo: {
				...item.professionalInfo,
				skills: item.professionalInfo.skills?.join(", ") ?? "",
				specialization: item.professionalInfo.specialization?.join(", ") ?? "",
			},
			visaInfo: {
				passportNumber: item.visaInfo.passportNumber,
				visa: item.visaInfo.visa ?? [],
			},
			documents: item.documents ?? [],
		});
	}, [item, form]);

	if (!item) return null;

	const handleDocumentFileChange = async (
		index: number,
		file: File | undefined,
	) => {
		if (!file) return;
		const base64 = await fileToBase64(file);
		const extension = file.name.split(".").pop() ?? "";
		const current = form.getValues(`documents.${index}`);
		updateDocument(index, {
			...current,
			docBase64: base64,
			docExtention: extension,
			docName: current.docName || file.name.replace(/\.[^/.]+$/, ""),
		});
	};

	const onSubmit = (values: EditWorkerFormValues) => {
		const payload = {
			...item,
			personalInfo: values.personalInfo,
			professionalInfo: {
				...values.professionalInfo,
				skills: values.professionalInfo.skills
					.split(",")
					.map((s) => s.trim())
					.filter(Boolean),
				specialization: values.professionalInfo.specialization
					.split(",")
					.map((s) => s.trim())
					.filter(Boolean),
			},
			visaInfo: values.visaInfo,
			documents: values.documents,
		};
		console.log("Updated worker:", payload);
		// dispatch your update-worker action here
		onOpenChangeHandler(false);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChangeHandler}>
			<DialogContent className="w-[95vw] sm:w-full sm:max-w-162.5 h-[90vh] sm:h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
				<DialogHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border shrink-0">
					<DialogTitle>Edit Worker</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="flex-1 h-0 flex flex-col"
					>
						<Tabs
							defaultValue="personal"
							className="flex-1 h-0 flex flex-col px-4 sm:px-6 pt-4"
						>
							<TabsList className="bg-secondary w-full justify-start shrink-0 overflow-x-auto">
								<TabsTrigger value="personal" className="text-xs sm:text-sm">
									Personal Info
								</TabsTrigger>
								<TabsTrigger value="professional" className="text-xs sm:text-sm">
									Professional Info
								</TabsTrigger>
								<TabsTrigger value="visa" className="text-xs sm:text-sm">
									VISA Info
								</TabsTrigger>
								<TabsTrigger value="documents" className="text-xs sm:text-sm">
									Documents
								</TabsTrigger>
							</TabsList>

							{/* ---------------- Personal Info ---------------- */}
							<TabsContent
								value="personal"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="personalInfo.firstName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>First Name</FormLabel>
												<FormControl>
													<Input placeholder="John" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.lastName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Last Name</FormLabel>
												<FormControl>
													<Input placeholder="Doe" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="personalInfo.email"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Email</FormLabel>
												<FormControl>
													<Input type="email" placeholder="john@example.com" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="personalInfo.phoneNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Phone Number</FormLabel>
												<FormControl>
													<Input placeholder="9876543210" maxLength={10} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="personalInfo.panNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>PAN Number</FormLabel>
												<FormControl>
													<Input
														placeholder="ABCDE1234F"
														maxLength={10}
														className="uppercase"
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
										name="personalInfo.aadharCardNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Aadhar Card Number</FormLabel>
												<FormControl>
													<Input placeholder="123456789012" maxLength={12} {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="personalInfo.state"
										render={({ field }) => (
											<FormItem>
												<FormLabel>State</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select a state" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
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
										name="personalInfo.nationality"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Nationality</FormLabel>
												<FormControl>
													<Input placeholder="Indian" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="personalInfo.passPortNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>
													Passport Number{" "}
													<span className="text-muted-foreground text-xs">
														(optional)
													</span>
												</FormLabel>
												<FormControl>
													<Input
														placeholder="P1234567"
														className="uppercase"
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
										name="personalInfo.photo"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Photo URL</FormLabel>
												<FormControl>
													<Input placeholder="https://..." {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="personalInfo.residentialAddress"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>Residential Address</FormLabel>
												<FormControl>
													<Input placeholder="House No, Street, City, PIN" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</TabsContent>

							{/* ---------------- Professional Info ---------------- */}
							<TabsContent
								value="professional"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="professionalInfo.jobTitle"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Job Title</FormLabel>
												<FormControl>
													<Input placeholder="Welder" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.company"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Company</FormLabel>
												<FormControl>
													<Input placeholder="L&T Construction" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="professionalInfo.experience"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Experience</FormLabel>
												<FormControl>
													<Input placeholder="5 Years" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.availability"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Availability</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select availability" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Available">Available</SelectItem>
														<SelectItem value="Not Available">
															Not Available
														</SelectItem>
														<SelectItem value="On Notice">On Notice</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="professionalInfo.status"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Status</FormLabel>
												<Select
													onValueChange={field.onChange}
													value={field.value}
												>
													<FormControl>
														<SelectTrigger className="w-full">
															<SelectValue placeholder="Select status" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="Approved">Approved</SelectItem>
														<SelectItem value="Pending">Pending</SelectItem>
														<SelectItem value="Rejected">Rejected</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.cv"
										render={({ field }) => (
											<FormItem>
												<FormLabel>CV URL</FormLabel>
												<FormControl>
													<Input placeholder="/mock/cv/worker.pdf" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="professionalInfo.skills"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>
													Skills{" "}
													<span className="text-muted-foreground text-xs">
														(comma separated)
													</span>
												</FormLabel>
												<FormControl>
													<Input placeholder="Welding, Fabrication, Safety" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="professionalInfo.specialization"
										render={({ field }) => (
											<FormItem className="sm:col-span-2">
												<FormLabel>
													Specialization{" "}
													<span className="text-muted-foreground text-xs">
														(comma separated)
													</span>
												</FormLabel>
												<FormControl>
													<Input placeholder="Industrial, Residential" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</TabsContent>

							{/* ---------------- VISA Info ---------------- */}
							<TabsContent
								value="visa"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="space-y-4">
									<FormField
										control={form.control}
										name="visaInfo.passportNumber"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Passport Number</FormLabel>
												<FormControl>
													<Input placeholder="P1234567" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<Separator />

									<div className="flex items-center justify-between">
										<p className="text-sm font-medium text-foreground">
											VISA Records
										</p>
										<Button
											type="button"
											variant="outline"
											size="sm"
											onClick={() =>
												appendVisa({
													contry: "",
													duration: "",
													issueDate: "",
													expiryDate: "",
													image: "",
												})
											}
										>
											<Plus className="h-3.5 w-3.5" />
											Add VISA
										</Button>
									</div>

									{visaFields.length === 0 && (
										<p className="text-sm text-muted-foreground">
											No VISA records added.
										</p>
									)}

									{visaFields.map((visaField, index) => (
										<div
											key={visaField.id}
											className="rounded-lg border border-border p-4 space-y-4 relative"
										>
											<Button
												type="button"
												variant="ghost"
												size="icon"
												className="absolute top-2 right-2 h-7 w-7 text-destructive hover:text-destructive"
												onClick={() => removeVisa(index)}
											>
												<Trash2 className="h-3.5 w-3.5" />
											</Button>

											<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pr-8">
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.contry`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Country</FormLabel>
															<FormControl>
																<Input placeholder="UAE" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.duration`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Duration</FormLabel>
															<FormControl>
																<Input placeholder="2 Years" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>

												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.issueDate`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Issue Date</FormLabel>
															<FormControl>
																<Input type="date" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.expiryDate`}
													render={({ field }) => (
														<FormItem>
															<FormLabel>Expiry Date</FormLabel>
															<FormControl>
																<Input type="date" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>

												<FormField
													control={form.control}
													name={`visaInfo.visa.${index}.image`}
													render={({ field }) => (
														<FormItem className="sm:col-span-2">
															<FormLabel>
																Image URL{" "}
																<span className="text-muted-foreground text-xs">
																	(optional)
																</span>
															</FormLabel>
															<FormControl>
																<Input placeholder="/mock/visa/worker.png" {...field} />
															</FormControl>
															<FormMessage />
														</FormItem>
													)}
												/>
											</div>
										</div>
									))}
								</div>
							</TabsContent>

							{/* ---------------- Documents ---------------- */}
							<TabsContent
								value="documents"
								className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
							>
								<div className="space-y-4">
									<div className="flex items-center justify-between">
										<p className="text-sm font-medium text-foreground">
											Documents
										</p>
										<Button
											type="button"
											variant="outline"
											size="sm"
											onClick={() =>
												appendDocument({
													docName: "",
													docBase64: "",
													docExtention: "",
												})
											}
										>
											<Plus className="h-3.5 w-3.5" />
											Add Document
										</Button>
									</div>

									{documentFields.length === 0 && (
										<p className="text-sm text-muted-foreground">
											No documents added.
										</p>
									)}

									{documentFields.map((docField, index) => {
										const hasFile = form.watch(`documents.${index}.docBase64`);
										const extension = form.watch(
											`documents.${index}.docExtention`,
										);

										return (
											<div
												key={docField.id}
												className="rounded-lg border border-border p-4 space-y-4 relative"
											>
												<Button
													type="button"
													variant="ghost"
													size="icon"
													className="absolute top-2 right-2 h-7 w-7 text-destructive hover:text-destructive"
													onClick={() => removeDocument(index)}
												>
													<Trash2 className="h-3.5 w-3.5" />
												</Button>

												<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pr-8">
													<FormField
														control={form.control}
														name={`documents.${index}.docName`}
														render={({ field }) => (
															<FormItem>
																<FormLabel>Document Name</FormLabel>
																<FormControl>
																	<Input placeholder="Passport" {...field} />
																</FormControl>
																<FormMessage />
															</FormItem>
														)}
													/>

													<FormItem>
														<FormLabel>File</FormLabel>
														<FormControl>
															<div className="flex items-center gap-2">
																<label
																	htmlFor={`doc-upload-${index}`}
																	className="flex items-center gap-1.5 text-xs border border-border rounded-md px-3 py-2 cursor-pointer hover:bg-muted text-foreground"
																>
																	<Upload className="h-3.5 w-3.5" />
																	{hasFile ? "Replace file" : "Upload file"}
																</label>
																<input
																	id={`doc-upload-${index}`}
																	type="file"
																	className="hidden"
																	onChange={(e) =>
																		handleDocumentFileChange(
																			index,
																			e.target.files?.[0],
																		)
																	}
																/>
																{hasFile && (
																	<div className="flex items-center gap-1 text-xs text-muted-foreground">
																		<FileText className="h-3.5 w-3.5" />
																		<Badge
																			variant="outline"
																			className="uppercase text-[10px]"
																		>
																			{extension || "file"}
																		</Badge>
																	</div>
																)}
															</div>
														</FormControl>
														<FormMessage>
															{
																form.formState.errors.documents?.[index]
																	?.docBase64?.message
															}
														</FormMessage>
													</FormItem>
												</div>
											</div>
										);
									})}
								</div>
							</TabsContent>
						</Tabs>

						<DialogFooter className="px-4 sm:px-6 py-4 border-t border-border shrink-0">
							<Button
								type="button"
								variant="outline"
								onClick={() => onOpenChangeHandler(false)}
							>
								Cancel
							</Button>
							<Button type="submit">Save Changes</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default EditWorker;