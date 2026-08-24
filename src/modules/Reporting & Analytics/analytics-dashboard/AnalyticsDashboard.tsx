import PageTitle from "@/components/system/PageTitle";
import AnalyticsChartAndTable from "./AnalyticsChartAndTable";
import FilerAndSearch from "./FilerAndSearch";
import SummaryCards from "./SummaryCards";

const AnalyticsDashboard = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Executive Overview & Key Metrics"
				subTitle="Analytics Dashboard"
			/>
			{/* filter bar */}
			<FilerAndSearch />

			{/* display cards */}
			<div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
				<div className="col-span-1 lg:col-span-2">
					<AnalyticsChartAndTable />
				</div>
				<div>
					<SummaryCards />
				</div>
			</div>
			<QuickActions/>
		</main>
	);
};

export default AnalyticsDashboard;


import {
	Backpack,
	ClipboardMinus,
	Database,
	Download,
	FileSpreadsheet
} from "lucide-react";

const actions = [
	{
		title: "Workforce Report",
		icon: ClipboardMinus,
		color: "bg-blue-500",
	},
	{
		title: "Camp Report",
		icon: Backpack,
		color: "bg-green-500",
	},
	{
		title: "Financial Summary",
		icon: Download,
		color: "bg-purple-500",
	},
	{
		title: "Mob. Pipeline",
		icon: Database,
		color: "bg-orange-500",
	},
	{
		title: "Custom Report",
		icon: FileSpreadsheet,
		color: "bg-red-500",
	},
];

function QuickActions() {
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
