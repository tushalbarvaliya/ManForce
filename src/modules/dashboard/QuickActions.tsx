import {
    Database,
    Download,
    FileSpreadsheet,
    FileText,
    Plus,
} from "lucide-react";

const actions = [
	{
		title: "New Requirement",
		icon: Plus,
		color: "bg-blue-500",
	},
	{
		title: "Daily Report",
		icon: FileText,
		color: "bg-green-500",
	},
	{
		title: "Export",
		icon: Download,
		color: "bg-purple-500",
	},
	{
		title: "Master File",
		icon: Database,
		color: "bg-orange-500",
	},
	{
		title: "WPS File",
		icon: FileSpreadsheet,
		color: "bg-red-500",
	},
];

export default function QuickActions() {
	return (
		<div className="bg-transparent">
			<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
				{actions.map((action) => {
					const Icon = action.icon;

					return (
						<button
							key={action.title}
							className="group flex flex-col items-center rounded-xl border p-5 transition-all hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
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
