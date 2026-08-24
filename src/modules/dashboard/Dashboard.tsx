import { Check, Flag, Landmark } from "lucide-react";
import type React from "react";

import PageTitle from "@/components/system/PageTitle";
import { SectionTitle } from "@/components/system/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import CampOccupancySummary from "./CampOccupancySummary";
import IdleWorkerBreakdown from "./IdleWorkerBreakdown";
import PayrollOverview from "./PayrollOverview";
import QuickActions from "./QuickActions";
import SitewiseMobilizationSummary from "./SitewiseMobilizationSummary";
import SystemAlerts from "./SystemAlerts";

type miniTitleContent = {
	number: number;
	title: string;
	subtitle: string;
};
const miniTitle: miniTitleContent[] = [
	{
		number: 2269,
		title: "Total Deployed",
		subtitle: "Active on site",
	},
	{
		number: 155,
		title: "Idle Deployed",
		subtitle: "Not on billable work",
	},
	{
		number: 53,
		title: "Idle Not Deployed",
		subtitle: "Available at camp",
	},
	{
		number: 2380,
		title: "Camp Occupancy",
		subtitle: "296 idle bed spaces",
	},
	{
		number: 42,
		title: "Absent Today",
		subtitle: "Across all sites",
	},
	{
		number: 68,
		title: "Mind Stream",
		subtitle: "Sub-contracted workers",
	},
];

const RecruitmentPipelineCardList: RecruitmentPipelineCardProps[] = [
	{
		number: 12,
		title: "Triggered",
	},
	{
		number: 8,
		title: "Shortlisted",
	},
	{
		number: 5,
		title: "Assessed",
	},
	{
		number: 4,
		title: "Offer Issued",
	},
	{
		number: 3,
		title: "Offer Accepted",
	},
	{
		number: 2,
		title: "Mobilised",
	},
	{
		number: 1,
		title: "Mobilised",
	},
];

const Dashboard = () => {
	return (
		<main className="space-y-4">
			{/* page title */}
			<PageTitle
				subTitle="Admin Dashboard"
				MainTitle="Workforce & Operations Overview"
			/>

			{/* Gate cards */}
			<div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
				<GateCard
					title="Gate 1"
					subtitle="Quotation issuance control — must be validated before recruitment"
					buttonLable={
						<>
							<Check className="h-4 w-4" />
							VALIDATED
						</>
					}
				/>
				<GateCard
					title="Gate 2"
					subtitle="Client-approved quotation confirmation — required before mobilization"
					buttonLable={
						<>
							<Flag className="h-4 w-4" />2 PENDING
						</>
					}
				/>
			</div>

			{/* dashbaord mini cards */}
			<div className="flex gap-2 flex-wrap">
				{miniTitle.map((item) => {
					return (
						<DashboardCard
							number={item.number}
							subtitle={item.subtitle}
							title={item.title}
							key={item.number}
						/>
					);
				})}
			</div>

			{/* grid lauoyt  */}
			<div className="grid  grid-cols-2 lg:grid-cols-3 gap-2">
				<div className="col-span-2">
					<SitewiseMobilizationSummary />
					<div>
						<SectionTitle>Recruitment Pipeline</SectionTitle>
						<div className="flex gap-2 flex-wrap">
							{RecruitmentPipelineCardList.map((item) => (
								<RecruitmentPipelineCard
									key={item.number}
									number={item.number}
									title={item.title}
								/>
							))}
						</div>
					</div>
				</div>
				<SystemAlerts />
				<IdleWorkerBreakdown />
				<CampOccupancySummary />
			</div>
			<div>
				<SectionTitle>Quick Actions</SectionTitle>
				<QuickActions />
			</div>
			<div>
				<SectionTitle>Payroll Readiness</SectionTitle>
				<PayrollOverview />
			</div>
		</main>
	);
};

export default Dashboard;

type GateCardProps = {
	title: string;
	subtitle: string;
	buttonLable: React.ReactNode;
};

function GateCard(item: GateCardProps) {
	return (
		<Card>
			<div className="flex items-center justify-between mx-4">
				<div>
					<h1 className="flex gap-2 items-center">
						<Landmark className="h-4 w-4" />
						{item.title}
					</h1>
					<p className="text-xs">{item.subtitle}</p>
				</div>
				<Button disabled variant={"outline"} className="text-[10px]">
					{item.buttonLable}
				</Button>
			</div>
		</Card>
	);
}

type DashboardCardProps = {
	number: number;
	title: string;
	subtitle: string;
};
function DashboardCard(item: DashboardCardProps) {
	return (
		<Card className="flex-1 min-w-40">
			<div className="flex flex-col gap-2 px-4">
				<h1 className="text-3xl  font-mono">{formatNumber(item.number)}</h1>
				<p className="text-sm font-mono">{item.title}</p>
				<p className="text-xs ">{item.subtitle}</p>
			</div>
		</Card>
	);
}

type RecruitmentPipelineCardProps = {
	number: number;
	title: string;
};

function RecruitmentPipelineCard(item: RecruitmentPipelineCardProps) {
	return (
		<Card className="flex-1 min-w-24">
			<div className="text-center">
				<h1 className="text-2xl">{item.number}</h1>
				<p className="text-xs text-center">{item.title}</p>
			</div>
		</Card>
	);
}
