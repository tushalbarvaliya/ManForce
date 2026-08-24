import { Plus, Upload } from "lucide-react";

import { SectionTitle } from "@/components/system/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

function SearchFilterCard() {
	return (
		<>
			<SectionTitle>Visa Application Status — Current Pipeline</SectionTitle>
			<Card className="mb-4">
				<CardHeader className="space-y-8 border-b bg-muted/20">
					{/* Filters */}
					<div className="grid gap-6 lg:grid-cols-12">
						{/* Search */}
						<div className="lg:col-span-6 space-y-2">
							<Label className="text-xs font-bold uppercase tracking-wider">
								Search Requisition / Role
							</Label>

							<Input placeholder="Search by job title, site, HR code..." />
						</div>

						{/* Trigger Type */}
						<div className="lg:col-span-3 space-y-2">
							<Label className="text-xs font-bold uppercase tracking-wider">
								Stage
							</Label>

							<Select>
								<SelectTrigger className="h-12 w-full">
									<SelectValue placeholder="All Types" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="all">All Types</SelectItem>
									<SelectItem value="Trigger A">Trigger A</SelectItem>
									<SelectItem value="Trigger B">Trigger B</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{/* Recruitment Type */}
						<div className="lg:col-span-3 space-y-2">
							<Label className="text-xs font-bold uppercase tracking-wider">
								Nationality
							</Label>

							<Select>
								<SelectTrigger className="h-12 w-full">
									<SelectValue placeholder="All" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="all">All</SelectItem>
									<SelectItem value="Local">Local</SelectItem>
									<SelectItem value="Overseas">Overseas</SelectItem>
									<SelectItem value="Redeployment">Redeployment</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{/* Status */}
						<div className="lg:col-span-3 lg:col-start-7 space-y-2">
							<Label className="text-xs font-bold uppercase tracking-wider">
								Site destined
							</Label>
							<Select>
								<SelectTrigger className="h-12 w-full">
									<SelectValue placeholder="All" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="all">All</SelectItem>
									<SelectItem value="Local">Local</SelectItem>
									<SelectItem value="Overseas">Overseas</SelectItem>
									<SelectItem value="Redeployment">Redeployment</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					{/* Actions */}
					<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
						<div className="flex gap-3">
							<Button type="button" className="px-8">
								Filters
							</Button>

							<Button type="button" variant="outline">
								Reset
							</Button>
						</div>

						<div className="flex gap-4">
							<Button className="bg-primary text-primary-foreground hover:bg-primary/90">
								<Plus className="mr-2 h-4 w-4" />
								Add Visa Application
							</Button>
							<Button className="bg-primary text-primary-foreground hover:bg-primary/90 capitalize">
								<Upload className="mr-2 h-4 w-4" />
								Bulk import visa data
							</Button>
						</div>
					</div>
				</CardHeader>
			</Card>
		</>
	);
}

export default SearchFilterCard;
