import PageTitle from "@/components/system/PageTitle";
import AdminDashboardCards from "./AdminDashboardCards";
import QuickLinks from "./QuickLinks";
import ServiceStatusLive from "./ServiceStatusLive";
import SummeryCards from "./SummeryCards";

const Dashboard = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Platform Health & Operations"
				subTitle="System Administration Dashboard"
			/>
			<AdminDashboardCards />
			<div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
				<div className="col-span-2">
					<ServiceStatusLive />
					<QuickLinks />
				</div>
				<div className="col-span-2 lg:col-span-1">
					<SummeryCards/>
				</div>
			</div>
		</main>
	);
};

export default Dashboard;
