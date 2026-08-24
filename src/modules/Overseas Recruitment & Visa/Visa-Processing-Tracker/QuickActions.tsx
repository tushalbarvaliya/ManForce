import {
    FolderDown,
    Plus,
    Upload
} from "lucide-react";

import { SectionTitle } from "@/components/system/SectionTitle";

const actions = [
	{
		title: "Add Visa Application",
		icon: Plus,
		color: "bg-blue-500",
	},
	{
		title: "Upload MOI Visa Report",
		icon: Upload,
		color: "bg-green-500",
	},
	{
		title: "Export Expiry Report",
		icon: FolderDown,
		color: "bg-purple-500",
	},
];

export default function QuickActions() {
	return (
		<div>
			<SectionTitle>Quick Actions</SectionTitle>
			<div className="bg-transparent grid grid-cols-2 gap-4">
				{actions.map((action) => {
					const Icon = action.icon;

					return (
						<button
							key={action.title}
							className="group flex flex-col items-center justify-center  rounded-xl border p-5 transition-all hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
						>
							<div
								className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full text-white ${action.color}`}
							>
								<Icon size={22} />
							</div>

							<span className="text-sm font-medium text-primary group-hover:text-blue-600">
								{action.title}
							</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}
