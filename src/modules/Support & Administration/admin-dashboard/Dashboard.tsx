import PageTitle from "@/components/system/PageTitle";
import AdminDashboardCards from "./AdminDashboardCards";

const Dashboard = () => {
	return (
		<main className="space-y-4">
			<PageTitle MainTitle="Platform Health & Operations" subTitle="System Administration Dashboard" />
            <AdminDashboardCards/>
		</main>
	);
};

export default Dashboard;
