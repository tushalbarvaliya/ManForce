import PageTitle from "@/components/system/PageTitle";
import AlertNotification from "./AlertNotification";
import CampwiseOccupancySummary from "./CampwiseOccupancySummary";
import CompanywiseCampDistribution from "./CompanywiseCampDistribution";
import DashboardCards from "./DashboardCards";
import QuickActions from "./QuickAction";

const Dashboard = () => {
	return (
		<main className="space-y-4">
			{/* Page title  */}
			<PageTitle
				MainTitle="Occupancy & Welfare Overview"
				subTitle="Camp Management Dashboard"
			/>

			{/* camp dashboard camp */}
			<DashboardCards />

			{/* Alert Notification */}
			<AlertNotification />

			{/*  */}
			<CampwiseOccupancySummary />
			{/*  */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
				<CompanywiseCampDistribution />
				<QuickActions/>
			</div>
		</main>
	);
};

export default Dashboard;
