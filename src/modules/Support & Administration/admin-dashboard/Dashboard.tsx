import PageTitle from "@/components/system/PageTitle";
import AdminDashboardCards from "./AdminDashboardCards";
import QuickLinks from "./QuickLinks";
import ServiceStatusLive from "./ServiceStatusLive";

const Dashboard = () => {
	return (
		<main className="space-y-4">
			<PageTitle
				MainTitle="Platform Health & Operations"
				subTitle="System Administration Dashboard"
			/>
			<AdminDashboardCards />
			<div className="grid grid-cols-3">
				<div className="col-span-2">
					<ServiceStatusLive />
					<QuickLinks />
				</div>
				<div></div>
			</div>
		</main>
	);
};

export default Dashboard;
