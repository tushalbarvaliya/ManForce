import type { VariantProps } from "class-variance-authority";
import { Download, FileText, Globe, Mail, MapPin, Phone } from "lucide-react";
import type React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge, type badgeVariants } from "@/components/ui/badge";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/store/store";
import type { WorkDataType } from "@/utils/workers.constant";
import { setViewWorkerVisibility } from "./store/worker-slice";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

const ViewWorker = ({ item }: { item: WorkDataType | null }) => {
	const open = useAppSelector((state) => state.worker.isViewOpen);
	const dispatch = useAppDispatch();

	const onOpenChangeHandler = (nextOpen: boolean) => {
		if (!nextOpen) {
			dispatch(setViewWorkerVisibility(false));
		}
	};

	if (!item) return null;

	const { personalInfo, professionalInfo, visaInfo, documents } = item;

	const statusVariant = (status: string): BadgeVariant => {
		switch (status?.toLowerCase()) {
			case "approved":
				return "default";
			case "pending":
				return "secondary";
			case "rejected":
				return "destructive";
			default:
				return "outline";
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChangeHandler}>
			<DialogContent className="w-[95vw] sm:w-full sm:max-w-162.5 h-[90vh] sm:h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
				<DialogHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border shrink-0">
					<DialogTitle>View Worker</DialogTitle>
				</DialogHeader>

				<div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 border-b border-border bg-muted/50 shrink-0">
					<div className="flex items-center gap-3 sm:gap-4">
						<Avatar className="h-14 w-14 sm:h-16 sm:w-16 border border-border shrink-0">
							<AvatarImage
								src={personalInfo.photo}
								alt={personalInfo.firstName}
							/>
							<AvatarFallback>
								{personalInfo.firstName?.[0]}
								{personalInfo.lastName?.[0]}
							</AvatarFallback>
						</Avatar>
						<div className="flex-1 min-w-0">
							<h3 className="text-base font-semibold text-foreground truncate">
								{personalInfo.firstName} {personalInfo.lastName}
							</h3>
							<p className="text-sm text-muted-foreground truncate">
								{professionalInfo.jobTitle} · {professionalInfo.company}
							</p>
						</div>
					</div>
					<Badge
						variant={statusVariant(professionalInfo.status)}
						className="self-start sm:self-auto sm:ml-auto"
					>
						{professionalInfo.status}
					</Badge>
				</div>

				{/* This wrapper is the key: h-0 + flex-1 forces a real, bounded
		    height on the flex child regardless of content size, which
		    min-h-0 alone sometimes fails to do across nested flex layers. */}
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

					{/* Native overflow-y-auto instead of ScrollArea — no Radix
			    Viewport height resolution to fight with. */}
					<TabsContent
						value="personal"
						className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
					>
						<div className="space-y-4">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField label="First Name" value={personalInfo.firstName} />
								<InfoField label="Last Name" value={personalInfo.lastName} />
							</div>

							<Separator />

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField
									label="Email"
									value={personalInfo.email}
									icon={<Mail className="h-3.5 w-3.5" />}
								/>
								<InfoField
									label="Phone Number"
									value={personalInfo.phoneNumber}
									icon={<Phone className="h-3.5 w-3.5" />}
								/>
							</div>

							<Separator />

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField label="PAN Number" value={personalInfo.panNumber} />
								<InfoField
									label="Aadhar Card Number"
									value={personalInfo.aadharCardNumber}
								/>
							</div>

							<Separator />

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField
									label="State"
									value={personalInfo.state}
									icon={<MapPin className="h-3.5 w-3.5" />}
								/>
								<InfoField
									label="Nationality"
									value={personalInfo.nationality}
									icon={<Globe className="h-3.5 w-3.5" />}
								/>
							</div>

							<Separator />

							<InfoField
								label="Residential Address"
								value={personalInfo.residentialAddress}
							/>

							<Separator />

							<InfoField
								label="Passport Number"
								value={personalInfo.passPortNumber}
							/>
						</div>
					</TabsContent>

					<TabsContent
						value="professional"
						className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
					>
						<div className="space-y-4">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField
									label="Job Title"
									value={professionalInfo.jobTitle}
								/>
								<InfoField label="Company" value={professionalInfo.company} />
							</div>

							<Separator />

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<InfoField
									label="Experience"
									value={professionalInfo.experience}
								/>
								<InfoField
									label="Availability"
									value={professionalInfo.availability}
								/>
							</div>

							<Separator />

							<div>
								<p className="text-xs font-medium text-muted-foreground mb-2">
									Skills
								</p>
								<div className="flex flex-wrap gap-2">
									{professionalInfo.skills?.map((skill) => (
										<Badge key={skill} variant="secondary">
											{skill}
										</Badge>
									))}
								</div>
							</div>

							<Separator />

							<div>
								<p className="text-xs font-medium text-muted-foreground mb-2">
									Specialization
								</p>
								<div className="flex flex-wrap gap-2">
									{professionalInfo.specialization?.map((spec) => (
										<Badge key={spec} variant="outline">
											{spec}
										</Badge>
									))}
								</div>
							</div>

							<Separator />

							<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between rounded-lg border border-border p-3">
								<div className="flex items-center gap-2">
									<FileText className="h-4 w-4 text-muted-foreground shrink-0" />
									<span className="text-sm text-foreground">
										Curriculum Vitae
									</span>
								</div>

								<a
									href={professionalInfo.cv}
									target="_blank"
									rel="noreferrer"
									className="flex items-center gap-1 text-xs text-primary hover:underline"
								>
									<Download className="h-3.5 w-3.5" />
									Download
								</a>
							</div>
						</div>
					</TabsContent>

					<TabsContent
						value="visa"
						className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
					>
						<div className="space-y-4">
							<InfoField
								label="Passport Number"
								value={visaInfo.passportNumber}
							/>

							<Separator />

							{visaInfo.visa?.length ? (
								<div className="space-y-3">
									{visaInfo.visa.map((v) => (
										<div
											key={`${v.contry}-${v.issueDate}`}
											className="rounded-lg border border-border p-4 flex flex-col sm:flex-row gap-4"
										>
											{v.image && (
												<img
													src={v.image}
													alt={v.contry}
													className="h-16 w-16 rounded-md object-cover border border-border shrink-0"
												/>
											)}
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 flex-1">
												<InfoField label="Country" value={v.contry} />
												<InfoField label="Duration" value={v.duration} />
												<InfoField label="Issue Date" value={v.issueDate} />
												<InfoField label="Expiry Date" value={v.expiryDate} />
											</div>
										</div>
									))}
								</div>
							) : (
								<p className="text-sm text-muted-foreground">
									No VISA records found.
								</p>
							)}
						</div>
					</TabsContent>

					<TabsContent
						value="documents"
						className="flex-1 min-h-0 overflow-y-auto mt-4 pr-2 pb-6"
					>
						<div className="space-y-3">
							{documents?.length ? (
								documents.map((doc) => (
									<div
										key={doc.docBase64}
										className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between rounded-lg border border-border p-3"
									>
										<div className="flex items-center gap-2 min-w-0">
											<FileText className="h-4 w-4 text-muted-foreground shrink-0" />
											<span className="text-sm text-foreground truncate">
												{doc.docName}
											</span>
											<Badge
												variant="outline"
												className="uppercase text-[10px] shrink-0"
											>
												{doc.docExtention}
											</Badge>
										</div>
										<button
											type="button"
											className="flex items-center gap-1 text-xs text-primary hover:underline self-start sm:self-auto"
											onClick={() => console.log("Download", doc.docName)}
										>
											<Download className="h-3.5 w-3.5" />
											Download
										</button>
									</div>
								))
							) : (
								<p className="text-sm text-muted-foreground">
									No documents uploaded.
								</p>
							)}
						</div>
					</TabsContent>
				</Tabs>
			</DialogContent>
		</Dialog>
	);
};

const InfoField = ({
	label,
	value,
	icon,
}: {
	label: string;
	value?: string;
	icon?: React.ReactNode;
}) => (
	<div>
		<p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
		<p className="text-sm text-foreground flex items-center gap-1.5 wrap-break-word">
			{icon}
			{value || "—"}
		</p>
	</div>
);

export default ViewWorker;
